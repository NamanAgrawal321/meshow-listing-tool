// Configuration
const API_BASE_URL = 'https://meesho-smart-catalog.preview.emergentagent.com/api';

// State
let currentImageBase64 = null;
let analysisResult = null;

// DOM Elements
const uploadSection = document.getElementById('upload-section');
const previewSection = document.getElementById('preview-section');
const loadingSection = document.getElementById('loading-section');
const resultsSection = document.getElementById('results-section');
const footer = document.getElementById('footer');

const uploadDropzone = document.getElementById('upload-dropzone');
const fileInput = document.getElementById('file-input');
const previewImage = document.getElementById('preview-image');
const changeImageBtn = document.getElementById('change-image-btn');
const analyzeBtn = document.getElementById('analyze-btn');
const resetBtn = document.getElementById('reset-btn');
const autofillBtn = document.getElementById('autofill-btn');

const seoTitleInput = document.getElementById('seo-title');
const seoDescInput = document.getElementById('seo-description');
const titleCount = document.getElementById('title-count');
const descCount = document.getElementById('desc-count');
const attributesGrid = document.getElementById('attributes-grid');
const priceRange = document.getElementById('price-range');
const priceRecommended = document.getElementById('price-recommended');
const keywordsContainer = document.getElementById('keywords-container');
const progressBar = document.getElementById('progress-bar');

// Upload Handlers
uploadDropzone.addEventListener('click', () => fileInput.click());
changeImageBtn.addEventListener('click', () => fileInput.click());

uploadDropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadDropzone.style.borderColor = '#fb7185';
  uploadDropzone.style.background = '#fff1f2';
});

uploadDropzone.addEventListener('dragleave', () => {
  uploadDropzone.style.borderColor = '#fda4af';
  uploadDropzone.style.background = 'rgba(255, 241, 242, 0.5)';
});

uploadDropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadDropzone.style.borderColor = '#fda4af';
  uploadDropzone.style.background = 'rgba(255, 241, 242, 0.5)';
  
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) {
    handleImageFile(file);
  }
});

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    handleImageFile(file);
  }
});

function handleImageFile(file) {
  // Validate file size (5MB max)
  if (file.size > 5 * 1024 * 1024) {
    alert('File size must be less than 5MB');
    return;
  }

  // Validate file type
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    alert('Only JPG, PNG, and WEBP formats are supported');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    currentImageBase64 = e.target.result.split(',')[1]; // Remove data:image/xxx;base64, prefix
    previewImage.src = e.target.result;
    
    // Show preview section
    uploadSection.style.display = 'none';
    previewSection.style.display = 'block';
    resultsSection.style.display = 'none';
    loadingSection.style.display = 'none';
    footer.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

// Analyze Button
analyzeBtn.addEventListener('click', async () => {
  if (!currentImageBase64) return;

  try {
    // Show loading
    previewSection.style.display = 'none';
    loadingSection.style.display = 'block';
    
    // Animate progress
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress > 90) progress = 90;
      progressBar.style.width = progress + '%';
    }, 200);

    // Call API
    const response = await fetch(`${API_BASE_URL}/analyze-product`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image_base64: currentImageBase64
      })
    });

    clearInterval(progressInterval);
    progressBar.style.width = '100%';

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Analysis failed');
    }

    analysisResult = await response.json();
    
    // Display results
    displayResults(analysisResult);
    
    // Show results section
    loadingSection.style.display = 'none';
    resultsSection.style.display = 'block';
    footer.style.display = 'flex';
    
  } catch (error) {
    console.error('Analysis error:', error);
    alert('Failed to analyze product: ' + error.message);
    
    // Go back to preview
    loadingSection.style.display = 'none';
    previewSection.style.display = 'block';
    progressBar.style.width = '0%';
  }
});

function displayResults(data) {
  // SEO Title
  seoTitleInput.value = data.seo_title;
  updateCharCount(seoTitleInput, titleCount, 80);

  // SEO Description
  seoDescInput.value = data.seo_description;
  updateCharCount(seoDescInput, descCount, 500);

  // Attributes
  attributesGrid.innerHTML = '';
  
  // Add category and sub-category first
  attributesGrid.innerHTML += createAttributeItem('Category', data.category);
  attributesGrid.innerHTML += createAttributeItem('Sub-Category', data.sub_category);
  
  // Add other attributes
  data.attributes.forEach(attr => {
    attributesGrid.innerHTML += createAttributeItem(attr.name, attr.value);
  });

  // Price
  priceRange.textContent = `₹${data.price_range.min} - ₹${data.price_range.max}`;
  priceRecommended.textContent = `₹${data.price_range.recommended}`;

  // Keywords (combine all types, show top 10)
  const allKeywords = [
    ...data.keywords.primary,
    ...data.keywords.longtail.slice(0, 3),
    ...data.keywords.feature.slice(0, 3)
  ].slice(0, 12);

  keywordsContainer.innerHTML = allKeywords
    .map(kw => `<span class="keyword-tag">${kw}</span>`)
    .join('');
}

function createAttributeItem(name, value) {
  return `
    <div class="attribute-item">
      <div class="attribute-name">${name}</div>
      <div class="attribute-value">${value}</div>
    </div>
  `;
}

function updateCharCount(input, countElement, max) {
  const count = input.value.length;
  countElement.textContent = `${count} / ${max}`;
  
  if (count > max) {
    countElement.style.color = '#dc2626';
  } else {
    countElement.style.color = '#94a3b8';
  }
}

// Character count listeners
seoTitleInput.addEventListener('input', () => updateCharCount(seoTitleInput, titleCount, 80));
seoDescInput.addEventListener('input', () => updateCharCount(seoDescInput, descCount, 500));

// Reset Button
resetBtn.addEventListener('click', () => {
  currentImageBase64 = null;
  analysisResult = null;
  fileInput.value = '';
  
  uploadSection.style.display = 'block';
  previewSection.style.display = 'none';
  loadingSection.style.display = 'none';
  resultsSection.style.display = 'none';
  footer.style.display = 'none';
  progressBar.style.width = '0%';
});

// Auto-fill Button
autofillBtn.addEventListener('click', async () => {
  if (!analysisResult) return;

  try {
    // Get current values (user might have edited)
    const dataToFill = {
      seo_title: seoTitleInput.value,
      seo_description: seoDescInput.value,
      category: analysisResult.category,
      sub_category: analysisResult.sub_category,
      attributes: analysisResult.attributes,
      price_recommended: analysisResult.price_range.recommended,
      keywords: analysisResult.keywords
    };

    // Get active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Check if on Meesho seller page
    if (!tab.url.includes('meesho.com')) {
      alert('Please open a Meesho catalog creation page first');
      return;
    }

    // Send message to content script
    chrome.tabs.sendMessage(tab.id, {
      action: 'autofill',
      data: dataToFill
    }, (response) => {
      if (chrome.runtime.lastError) {
        alert('Please refresh the Meesho page and try again');
        return;
      }
      
      if (response && response.success) {
        alert('✓ Form auto-filled successfully!');
      } else {
        alert('Failed to auto-fill. Please ensure you are on the product catalog page.');
      }
    });

  } catch (error) {
    console.error('Auto-fill error:', error);
    alert('Failed to auto-fill form: ' + error.message);
  }
});