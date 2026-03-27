// Background service worker for Chrome Extension

console.log('Meesho Catalog Automation - Background Service Worker Loaded');

// Listen for extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Extension installed successfully');
    
    // Open welcome page or show notification
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: 'Meesho Catalog Automation',
      message: 'Extension installed! Click the extension icon to get started.',
      priority: 2
    });
  }
});

// Handle messages from popup or content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'checkMeeshoPage') {
    // Check if current tab is on Meesho
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const currentTab = tabs[0];
      const isMeesho = currentTab.url.includes('meesho.com');
      sendResponse({ isMeesho });
    });
    return true; // Keep message channel open
  }
  
  if (request.action === 'saveAnalysis') {
    // Save analysis result to storage
    chrome.storage.local.set({ lastAnalysis: request.data }, () => {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'getLastAnalysis') {
    // Retrieve last analysis result
    chrome.storage.local.get(['lastAnalysis'], (result) => {
      sendResponse({ data: result.lastAnalysis });
    });
    return true;
  }
});

// Handle tab updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && tab.url.includes('meesho.com')) {
    console.log('Meesho page loaded - Extension ready');
  }
});