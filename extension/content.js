// Content script for auto-filling Meesho catalog forms

console.log('Meesho Catalog Automation - Content Script Loaded');

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'autofill') {
    try {
      const result = autofillMeeshoForm(request.data);
      sendResponse({ success: result });
    } catch (error) {
      console.error('Auto-fill error:', error);
      sendResponse({ success: false, error: error.message });
    }
  }
  return true; // Keep message channel open for async response
});

function autofillMeeshoForm(data) {
  console.log('Auto-filling Meesho form with data:', data);

  // Common selectors for form fields (Meesho's actual selectors may vary)
  // These are generic patterns - adjust based on actual Meesho DOM structure
  
  const selectorStrategies = {
    // Title field
    title: [
      'input[name*="title"]',
      'input[placeholder*="title"]',
      'input[placeholder*="Product Name"]',
      'input[id*="title"]',
      'textarea[name*="title"]'
    ],
    
    // Description field
    description: [
      'textarea[name*="description"]',
      'textarea[placeholder*="description"]',
      'textarea[id*="description"]',
      'div[contenteditable="true"]'
    ],
    
    // Category dropdown
    category: [
      'select[name*="category"]',
      'select[id*="category"]',
      'input[name*="category"]'
    ],
    
    // Price field
    price: [
      'input[name*="price"]',
      'input[placeholder*="price"]',
      'input[type="number"][name*="mrp"]',
      'input[id*="price"]'
    ]
  };

  let filledFields = 0;

  // Fill Title
  const titleField = findField(selectorStrategies.title);
  if (titleField) {
    setFieldValue(titleField, data.seo_title);
    filledFields++;
    console.log('✓ Title filled');
  }

  // Fill Description
  const descField = findField(selectorStrategies.description);
  if (descField) {
    setFieldValue(descField, data.seo_description);
    filledFields++;
    console.log('✓ Description filled');
  }

  // Fill Category
  const categoryField = findField(selectorStrategies.category);
  if (categoryField) {
    if (categoryField.tagName === 'SELECT') {
      selectDropdownOption(categoryField, data.category);
    } else {
      setFieldValue(categoryField, data.category);
    }
    filledFields++;
    console.log('✓ Category filled');
  }

  // Fill Price
  const priceField = findField(selectorStrategies.price);
  if (priceField) {
    setFieldValue(priceField, data.price_recommended.toString());
    filledFields++;
    console.log('✓ Price filled');
  }

  // Try to fill attributes
  if (data.attributes && data.attributes.length > 0) {
    data.attributes.forEach(attr => {
      const attrField = findFieldByLabel(attr.name);
      if (attrField) {
        setFieldValue(attrField, attr.value);
        filledFields++;
        console.log(`✓ ${attr.name} filled`);
      }
    });
  }

  console.log(`Auto-fill complete: ${filledFields} fields filled`);
  
  // Highlight filled fields briefly
  highlightFilledFields();
  
  return filledFields > 0;
}

function findField(selectors) {
  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element && isVisible(element)) {
      return element;
    }
  }
  return null;
}

function findFieldByLabel(labelText) {
  // Try to find field by associated label
  const labels = Array.from(document.querySelectorAll('label'));
  const matchingLabel = labels.find(label => 
    label.textContent.toLowerCase().includes(labelText.toLowerCase())
  );
  
  if (matchingLabel) {
    // Try to find associated input
    const forAttr = matchingLabel.getAttribute('for');
    if (forAttr) {
      return document.getElementById(forAttr);
    }
    
    // Try to find input within label
    const input = matchingLabel.querySelector('input, textarea, select');
    if (input) return input;
    
    // Try to find next sibling input
    let next = matchingLabel.nextElementSibling;
    while (next) {
      if (next.tagName === 'INPUT' || next.tagName === 'TEXTAREA' || next.tagName === 'SELECT') {
        return next;
      }
      const input = next.querySelector('input, textarea, select');
      if (input) return input;
      next = next.nextElementSibling;
    }
  }
  
  return null;
}

function isVisible(element) {
  return element.offsetWidth > 0 && 
         element.offsetHeight > 0 && 
         window.getComputedStyle(element).visibility !== 'hidden';
}

function setFieldValue(field, value) {
  // Set value
  field.value = value;
  
  // Trigger events to ensure React/Vue detect the change
  field.dispatchEvent(new Event('input', { bubbles: true }));
  field.dispatchEvent(new Event('change', { bubbles: true }));
  field.dispatchEvent(new Event('blur', { bubbles: true }));
  
  // For contenteditable divs
  if (field.isContentEditable) {
    field.textContent = value;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

function selectDropdownOption(selectElement, optionText) {
  // Try to find matching option
  const options = Array.from(selectElement.options);
  const matchingOption = options.find(opt => 
    opt.text.toLowerCase().includes(optionText.toLowerCase()) ||
    opt.value.toLowerCase().includes(optionText.toLowerCase())
  );
  
  if (matchingOption) {
    selectElement.value = matchingOption.value;
    selectElement.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }
  
  return false;
}

function highlightFilledFields() {
  const allInputs = document.querySelectorAll('input[value]:not([value=""]), textarea:not(:empty)');
  
  allInputs.forEach(input => {
    const originalBorder = input.style.border;
    const originalTransition = input.style.transition;
    
    input.style.transition = 'border 0.3s ease';
    input.style.border = '2px solid #10b981';
    
    setTimeout(() => {
      input.style.border = originalBorder;
      setTimeout(() => {
        input.style.transition = originalTransition;
      }, 300);
    }, 1500);
  });
}

// Observer to detect when Meesho catalog page is loaded
const observer = new MutationObserver((mutations) => {
  // Check if catalog form is loaded
  const hasCatalogForm = document.querySelector('form, input[name*="title"], textarea[name*="description"]');
  if (hasCatalogForm) {
    console.log('Meesho catalog form detected - Ready for auto-fill');
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});