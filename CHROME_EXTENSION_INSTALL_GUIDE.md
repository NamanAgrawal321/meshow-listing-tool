# Chrome Extension Installation Guide

## 📥 Step 1: Download Extension Files

### Option A: Download ZIP File
1. Download the extension package: `/app/meesho-extension.zip`
2. Extract the ZIP file to a folder on your computer (e.g., `Desktop/meesho-extension/`)
3. **IMPORTANT:** After extracting, you should see a folder named `extension` with these files:
   ```
   extension/
   ├── manifest.json
   ├── popup.html
   ├── popup.css
   ├── popup.js
   ├── content.js
   ├── background.js
   └── icons/
       ├── icon16.png
       ├── icon48.png
       └── icon128.png
   ```

### Option B: Copy Files Manually
If you have access to the server, copy the entire `/app/extension/` folder to your local machine.

## 🔧 Step 2: Load Extension in Chrome

### 1. Open Chrome Extensions Page
- **Method 1:** Type `chrome://extensions/` in the address bar and press Enter
- **Method 2:** Click Menu (⋮) → Extensions → Manage Extensions

### 2. Enable Developer Mode
- Look for the **"Developer mode"** toggle in the top-right corner
- **Turn it ON** (it should turn blue)

### 3. Load Unpacked Extension
- Click the **"Load unpacked"** button (appears after enabling Developer mode)
- **CRITICAL:** Navigate to and select the **`extension`** folder (not the parent folder)
  
  ✅ **CORRECT:** Select the folder that contains `manifest.json` directly
  ```
  Desktop/
    └── meesho-extension/
        └── extension/  ← SELECT THIS FOLDER
            ├── manifest.json
            ├── popup.html
            └── ...
  ```
  
  ❌ **WRONG:** Don't select the parent folder
  ```
  Desktop/
    └── meesho-extension/  ← DON'T SELECT THIS
        └── extension/
  ```

### 4. Verify Installation
After loading, you should see:
- ✅ Extension card appears with name "Meesho Catalog Automation"
- ✅ Version: 1.0.0
- ✅ No errors displayed
- ✅ Extension icon appears in Chrome toolbar (you may need to pin it)

## 🎯 Step 3: Pin Extension to Toolbar

1. Click the **puzzle piece icon** (🧩) in Chrome toolbar
2. Find "Meesho Catalog Automation"
3. Click the **pin icon** (📌) to pin it to toolbar

## ✅ Step 4: Test Extension

1. Click the extension icon in toolbar
2. Popup should open (420px × 500px window)
3. You should see:
   - "Catalog AI" header with sparkle icon
   - "Powered by Gemini" badge
   - Upload dropzone
   - "Drop product image here" text

## 🚨 Troubleshooting

### Error: "Manifest file is missing or unreadable"
**Cause:** You selected the wrong folder
**Fix:** Make sure you select the folder that **directly contains** `manifest.json`

### Error: "Failed to load extension"
**Cause:** Manifest syntax error or missing files
**Fix:** 
1. Re-download the extension files
2. Ensure all files are extracted properly
3. Check that `icons/` folder exists with all 3 PNG files

### Extension Icon Not Showing
**Fix:**
1. Click puzzle icon (🧩) in toolbar
2. Find "Meesho Catalog Automation"
3. Click pin icon to make it visible

### Popup Not Opening
**Fix:**
1. Right-click extension icon → Inspect popup
2. Check console for errors
3. Verify `popup.html` exists in the extension folder

### API Not Working
**Fix:**
1. Check `/app/extension/popup.js` line 2
2. Ensure API URL is correct: `https://meesho-smart-catalog.preview.emergentagent.com/api`
3. Test API: Open browser console and run:
   ```javascript
   fetch('https://meesho-smart-catalog.preview.emergentagent.com/api/')
     .then(r => r.json())
     .then(console.log)
   ```

## 📂 Folder Structure Checklist

Before loading, verify your folder structure:
```
✅ manifest.json exists in root
✅ popup.html exists in root
✅ popup.css exists in root
✅ popup.js exists in root
✅ content.js exists in root
✅ background.js exists in root
✅ icons/ folder exists
✅ icons/icon16.png exists
✅ icons/icon48.png exists
✅ icons/icon128.png exists
```

## 🎓 Quick Video Guide (Text Version)

1. **Extract ZIP** → Double-click `meesho-extension.zip`
2. **Open extracted folder** → Open `extension` folder
3. **Verify files** → See `manifest.json` and other files
4. **Open Chrome** → Go to `chrome://extensions/`
5. **Enable Dev Mode** → Toggle top-right
6. **Click "Load unpacked"** → Select `extension` folder
7. **Done!** → Extension appears in list

## 📞 Still Having Issues?

1. **Take screenshot** of the error message
2. **Check folder path** - Make sure you're selecting the correct folder
3. **Verify manifest.json** - Open it in a text editor, ensure it's valid JSON
4. **Try different location** - Move extension folder to Desktop and try again
5. **Check Chrome version** - Manifest V3 requires Chrome 88+

---

## ✨ Success! What's Next?

Once installed:
1. Click extension icon
2. Upload a product image (JPG, PNG, or WEBP)
3. Click "Generate SEO Content"
4. Wait 3-8 seconds for AI analysis
5. Review and edit the generated content
6. Open Meesho catalog page
7. Click "Auto-Fill Meesho Form"

**Enjoy automated catalog creation! 🎉**
