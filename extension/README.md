# Meesho Catalog Automation Chrome Extension

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![AI](https://img.shields.io/badge/AI-Gemini%203%20Flash-green)

A powerful Chrome Extension that automates product catalog listing on the Meesho Seller Panel using AI.

## ✨ Features

### 📸 Image Upload & AI Analysis
- Drag & drop or click to upload product images
- AI-powered product detection and analysis
- Supports JPG, PNG, WEBP formats (max 5MB)

### 📝 SEO Content Generation
- **SEO-Optimized Titles**: 60-80 character titles with high-intent keywords
- **Conversion-Focused Descriptions**: 200-300 word descriptions with features, benefits, and use cases
- **Smart Keyword Engine**: Primary, long-tail, category, usage, and feature keywords
- **Indian E-commerce Focus**: Hinglish keywords and Meesho-style optimization

### 🎯 Intelligent Attribute Detection
- Automatic category and sub-category prediction
- Product type, color, material detection
- Usage context analysis (Kitchen, Gym, Kids, Home, etc.)
- Design style and target audience identification
- Set quantity and dimension estimation

### 💰 Smart Price Suggestion
- AI-based price range estimation
- Recommended pricing based on category and quality
- Indian market pricing patterns (INR)

### ✍️ Human Review Mode
- Edit all AI-generated content before submission
- Real-time character count for title/description
- Preview all attributes and keywords
- Adjust pricing as needed

### ⚡ One-Click Auto-Fill
- Automatically fills Meesho catalog form fields
- DOM automation with intelligent field detection
- Handles text inputs, dropdowns, and textareas
- Visual feedback on filled fields

## 🛠️ Technology Stack

### Chrome Extension (Manifest V3)
- **popup.html/js/css**: Extension UI interface
- **content.js**: DOM manipulation on Meesho pages
- **background.js**: Service worker for message handling

### Backend (FastAPI)
- **Python FastAPI**: RESTful API server
- **MongoDB**: Product listing storage
- **Gemini 3 Flash**: Vision + text AI model
- **emergentintegrations**: LLM integration library

## 🚀 Installation

### Step 1: Install Backend Dependencies

```bash
cd /app/backend
pip install -r requirements.txt
```

### Step 2: Configure Environment

The `.env` file is already configured with:
- MongoDB connection
- Emergent LLM Key (Gemini 3 Flash access)
- CORS settings

### Step 3: Start Backend Server

The backend is already running on port 8001 via supervisor.

### Step 4: Load Chrome Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **Load unpacked**
4. Select the `/app/extension` folder
5. The extension icon will appear in your toolbar

### Step 5: Configure API URL

**IMPORTANT**: Before using the extension, you need to update the API URL:

1. Open `/app/extension/popup.js`
2. Find line 2: `const API_BASE_URL = 'https://YOUR_APP_URL.preview.emergentagent.com/api';`
3. Replace `YOUR_APP_URL` with your actual deployment URL
4. Reload the extension in Chrome

## 📚 Usage Guide

### For Sellers:

1. **Open Extension**: Click the extension icon in Chrome toolbar
2. **Upload Image**: Drag & drop or click to upload a product image
3. **Generate Content**: Click "Generate SEO Content" button
4. **Review & Edit**: Review AI-generated title, description, attributes, and pricing
5. **Navigate to Meesho**: Open Meesho Seller Panel catalog creation page
6. **Auto-Fill**: Click "Auto-Fill Meesho Form" button in the extension
7. **Submit**: Review the auto-filled form and submit to Meesho

### Tips for Best Results:
- Use clear, well-lit product images
- Single product per image works best
- Include product in context (e.g., kitchen item in kitchen setting)
- Review and customize AI suggestions before auto-filling

## 💻 API Endpoints

### POST `/api/analyze-product`
Analyze product image and generate SEO content

**Request:**
```json
{
  "image_base64": "base64_encoded_image_string"
}
```

**Response:**
```json
{
  "seo_title": "Premium Stainless Steel Kitchen Container Set...",
  "seo_description": "Long description with features and benefits...",
  "category": "Home & Kitchen",
  "sub_category": "Kitchen Storage",
  "attributes": [
    {"name": "Color", "value": "Silver", "confidence": "high"},
    {"name": "Material", "value": "Stainless Steel", "confidence": "high"}
  ],
  "keywords": {
    "primary": ["kitchen container", "storage set", ...],
    "longtail": ["airtight kitchen storage containers", ...],
    "category": ["kitchen", "storage", ...],
    "usage": ["food storage", "pantry organization", ...],
    "feature": ["airtight", "durable", ...]
  },
  "price_range": {
    "min": 299,
    "max": 799,
    "recommended": 499,
    "currency": "INR"
  }
}
```

### POST `/api/save-listing`
Save product listing to database

### GET `/api/listings`
Get all saved product listings

## 🎨 Design System

- **Theme**: Light, soft utility aesthetic
- **Primary Color**: Rose-600 (#e11d48)
- **Fonts**: Manrope (headings), IBM Plex Sans (body)
- **Layout**: Fixed 420px width, scrollable content
- **Components**: Custom styled inputs, cards, buttons with tactile feedback

## 🔒 Security

- API key stored securely in backend `.env`
- CORS configured for extension access
- Client-side image validation (type, size)
- MongoDB ObjectId handling for JSON serialization

## 🛡️ Error Handling

- Image validation (format, size)
- API error messages
- Fallback UI states
- Content script retry logic
- Meesho page detection

## 👥 Target Users

- Meesho sellers scaling their catalog
- E-commerce agencies managing multiple seller accounts
- Product photographers creating listings
- Anyone wanting to save time on catalog creation

## 📈 Future Enhancements

- **Bulk Mode**: Upload multiple images at once
- **Image Enhancement**: Auto-crop, background removal
- **Multi-language**: Support for Hindi descriptions
- **Analytics**: Track listing performance
- **Templates**: Save and reuse attribute templates
- **Competitive Analysis**: Price comparison with similar products

## 🐛 Known Limitations

- Meesho DOM structure may change (requires selector updates)
- Some complex form fields may not auto-fill
- AI accuracy depends on image quality
- API rate limits apply (Emergent LLM Key)

## 📝 License

MIT License - Free for commercial use

## 👤 Support

For issues or questions:
1. Check Meesho page URL is correct
2. Ensure extension has permissions
3. Verify API URL is configured
4. Check browser console for errors

---

**Built with ❤️ for Meesho Sellers**

*Powered by Gemini 3 Flash AI*