# Meesho Catalog Automation - Testing Guide

## Backend Testing

### Test API Health
```bash
curl https://YOUR_APP_URL.preview.emergentagent.com/api/
```

### Test Product Analysis

1. Convert a product image to base64:
```bash
base64 -w 0 /path/to/product.jpg > image_base64.txt
```

2. Test the analysis endpoint:
```bash
curl -X POST https://YOUR_APP_URL.preview.emergentagent.com/api/analyze-product \
  -H "Content-Type: application/json" \
  -d '{
    "image_base64": "PASTE_BASE64_HERE"
  }'
```

### Expected Response
You should get a JSON response with:
- `seo_title`: SEO-optimized product title
- `seo_description`: Detailed product description
- `category` and `sub_category`: Product classification
- `attributes`: Array of detected attributes
- `keywords`: Object with different keyword types
- `price_range`: Price suggestions in INR

## Extension Testing

### 1. Installation Test
- Load extension in Chrome
- Check extension icon appears
- Click icon to open popup
- Verify UI loads correctly

### 2. Image Upload Test
- Click upload area
- Select a product image (JPG/PNG/WEBP)
- Verify image preview appears
- Test drag & drop functionality

### 3. AI Analysis Test
- Upload a product image
- Click "Generate SEO Content"
- Verify loading animation appears
- Check progress bar animation
- Verify results display correctly:
  - SEO Title (editable)
  - SEO Description (editable)
  - Attributes grid
  - Price suggestions
  - Keywords tags

### 4. Edit Mode Test
- Edit the SEO title
- Edit the description
- Verify character counters update
- Check counter turns red when exceeding limit

### 5. Auto-Fill Test
- Open Meesho Seller Panel catalog page
- Generate content in extension
- Click "Auto-Fill Meesho Form"
- Verify fields are filled
- Check visual feedback (green borders)

### 6. Reset Test
- Click "Reset" button
- Verify all sections reset to initial state
- Check file input is cleared

## Sample Product Images for Testing

Test with various product types:
1. **Kitchen items**: Containers, utensils, appliances
2. **Fashion**: Clothing, accessories, footwear
3. **Electronics**: Mobile accessories, gadgets
4. **Kids products**: Toys, clothing, books
5. **Home decor**: Wall art, cushions, lighting

## Troubleshooting

### Extension Not Loading
- Check Chrome version (needs Manifest V3 support)
- Verify all files are in /app/extension folder
- Check browser console for errors

### API Not Responding
- Verify backend server is running
- Check API_BASE_URL in popup.js is correct
- Test API endpoint with curl
- Check CORS settings

### Auto-Fill Not Working
- Ensure you're on a Meesho catalog page
- Refresh the Meesho page
- Check content script is loaded (console log)
- Verify extension has permissions for meesho.com

### AI Analysis Failing
- Check image size (max 5MB)
- Verify image format (JPG/PNG/WEBP only)
- Check backend logs for errors
- Verify EMERGENT_LLM_KEY is set

## Performance Testing

- Image upload: < 1 second
- AI analysis: 3-8 seconds
- Auto-fill: < 1 second
- Memory usage: < 50MB

## Browser Compatibility

- Chrome 88+ (Manifest V3 required)
- Edge 88+ (Chromium-based)
- Brave (latest)
- Opera (latest)

Not compatible with Firefox (uses different extension format).