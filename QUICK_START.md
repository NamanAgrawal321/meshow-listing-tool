# Quick Start Guide - Meesho Catalog Automation

## \ud83d\ude80 5-Minute Setup

### 1. Verify Backend (30 seconds)
```bash
# Check backend is running
sudo supervisorctl status backend

# Test API
curl https://meesho-smart-catalog.preview.emergentagent.com/api/

# Expected: {"message":"Meesho Catalog Automation API","version":"1.0.0"}
```

### 2. Install Chrome Extension (2 minutes)

**Step-by-step:**

1. Open Chrome browser
2. Go to: `chrome://extensions/`
3. Toggle **"Developer mode"** ON (top-right corner)
4. Click **"Load unpacked"**
5. Navigate to `/app/extension` folder
6. Click **"Select Folder"**
7. Extension appears with rose icon \u2728

### 3. First Test Run (2 minutes)

1. **Click extension icon** (toolbar)
2. **Upload test image**:
   - Use any product photo (kitchen item, fashion, electronics)
   - Or drag & drop
3. **Click "Generate SEO Content"**
4. **Wait 3-8 seconds** for AI analysis
5. **Review results**:
   - SEO title (\u2713)
   - Description (\u2713)
   - Category & attributes (\u2713)
   - Price suggestion (\u2713)
   - Keywords (\u2713)

## \ud83c\udfaf How to Use for Meesho Listing

### Full Workflow:

1. **Get product image** (clear, well-lit photo)
2. **Open extension** (click toolbar icon)
3. **Upload image** (drag & drop or click)
4. **Generate content** (AI analyzes in 3-8s)
5. **Review & edit** (customize title/description)
6. **Open Meesho** (catalog creation page)
7. **Auto-fill** (click button in extension)
8. **Submit** (review form, submit to Meesho)

**Time saved:** 15 minutes \u2192 2 minutes \u23f1\ufe0f

## \ud83d\udcda Extension Features

### \u2705 Available Now
- \u2728 AI image analysis (Gemini 3 Flash)
- \ud83d\udcdd SEO title generation (60-80 chars)
- \ud83d\udcc4 SEO description (200-300 words)
- \ud83c\udfaf Attribute detection (color, material, etc.)
- \ud83d\udcb0 Price suggestions (INR)
- \ud83d\udd11 Keyword extraction (primary, long-tail, category)
- \u270d\ufe0f Edit mode (customize before auto-fill)
- \u26a1 One-click auto-fill (Meesho forms)

### \ud83d\udd12 Auto-Fill Compatibility
Works with Meesho catalog forms containing:
- Product title field
- Description textarea
- Category dropdown
- Price input
- Attribute fields

**Note:** Meesho's DOM may change. If auto-fill stops working, the content script may need selector updates.

## \ud83d\udcbb Technical Details

### API Endpoint
```
https://meesho-smart-catalog.preview.emergentagent.com/api/analyze-product
```

### Request Format
```json
{
  "image_base64": "base64_encoded_image_string"
}
```

### Response Contains
- SEO-optimized title & description
- Category & sub-category predictions
- Product attributes with confidence scores
- Keyword sets (5 types)
- Price range with recommendation

### AI Model
- **Provider:** Google Gemini
- **Model:** gemini-3-flash-preview
- **Capabilities:** Vision + Text generation
- **Authentication:** Emergent LLM Key

## \u26a0\ufe0f Troubleshooting

### Extension not visible?
- Enable "Developer mode" in chrome://extensions/
- Click puzzle icon \u2192 Pin the extension

### API not responding?
```bash
sudo supervisorctl restart backend
sleep 3
curl https://meesho-smart-catalog.preview.emergentagent.com/api/
```

### Auto-fill not working?
- Ensure you're on `seller.meesho.com` or related URL
- Refresh Meesho page
- Check console (F12) for errors
- Verify extension has permissions

### Analysis taking too long?
- Normal: 3-8 seconds
- If > 15 seconds: Check backend logs
```bash
tail -f /var/log/supervisor/backend.*.log
```

## \ud83d\udcca Performance

| Metric | Value |
|--------|-------|
| Extension size | ~50KB |
| Memory usage | <50MB |
| API response | 3-8s |
| Auto-fill speed | <1s |
| Max image size | 5MB |

## \ud83c\udfa8 Design Credits

- **Theme:** Light, soft utility aesthetic
- **Colors:** Rose-600 primary, slate neutrals
- **Fonts:** Manrope (headings), IBM Plex Sans (body)
- **Icons:** Lucide React
- **Layout:** 420px fixed width, sticky header/footer

## \ud83d\udd10 Security

- \u2705 API key in backend only (not in extension)
- \u2705 CORS configured properly
- \u2705 No sensitive data in local storage
- \u2705 Content script scoped to Meesho domains
- \u2705 Image validation (type, size)

## \ud83d\udcde Support

### Common Issues

**Q: Image upload fails?**
A: Check file format (JPG/PNG/WEBP only), size (<5MB)

**Q: SEO content doesn't match product?**
A: Use clearer image, better lighting, single product focus

**Q: Auto-fill fills wrong fields?**
A: Meesho may have changed their form. Edit manually.

**Q: Extension crashes?**
A: Reload extension in chrome://extensions/

### Debug Mode

Open console in popup:
1. Right-click extension popup
2. Select "Inspect"
3. Check console tab for errors

---

## \u2705 Success Checklist

- [ ] Backend API responding (curl test)
- [ ] Extension loaded in Chrome
- [ ] Extension icon visible in toolbar
- [ ] Image upload works (drag & drop)
- [ ] AI analysis generates results
- [ ] Title & description editable
- [ ] Character counters working
- [ ] Keywords displayed
- [ ] Reset button works
- [ ] Auto-fill button attempts to fill Meesho form

---

**\ud83c\udf89 You're ready to automate Meesho catalog creation!**

**Tip:** Start with 3-5 products to get familiar with the tool, then scale up for maximum time savings.
