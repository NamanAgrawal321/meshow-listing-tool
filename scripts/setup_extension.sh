#!/bin/bash

# Meesho Catalog Automation - Quick Setup Script

echo "========================================"
echo "Meesho Catalog Automation - Setup"
echo "========================================"
echo ""

# Check backend status
echo "[1/4] Checking backend status..."
if sudo supervisorctl status backend | grep -q "RUNNING"; then
    echo "✓ Backend is running"
else
    echo "✗ Backend is not running. Starting..."
    sudo supervisorctl start backend
    sleep 3
fi
echo ""

# Test API
echo "[2/4] Testing API connection..."
API_URL=$(grep REACT_APP_BACKEND_URL /app/frontend/.env | cut -d '=' -f2)
if curl -s "$API_URL/api/" | grep -q "Meesho"; then
    echo "✓ API is responding"
    echo "   API URL: $API_URL/api/"
else
    echo "✗ API is not responding"
    exit 1
fi
echo ""

# Check extension files
echo "[3/4] Verifying extension files..."
if [ -d "/app/extension" ] && [ -f "/app/extension/manifest.json" ]; then
    echo "✓ Extension folder exists"
    file_count=$(ls -1 /app/extension/*.{html,js,css,json} 2>/dev/null | wc -l)
    echo "   Files found: $file_count"
else
    echo "✗ Extension folder or files missing"
    exit 1
fi
echo ""

# Display installation instructions
echo "[4/4] Installation Instructions"
echo "========================================"
echo ""
echo "To install the Chrome Extension:"
echo ""
echo "1. Open Chrome and navigate to: chrome://extensions/"
echo ""
echo "2. Enable 'Developer mode' (toggle in top-right corner)"
echo ""
echo "3. Click 'Load unpacked' button"
echo ""
echo "4. Navigate to and select: /app/extension"
echo ""
echo "5. The extension icon will appear in your toolbar"
echo ""
echo "========================================"
echo "Setup complete! ✓"
echo "========================================"
echo ""
echo "API Endpoint: $API_URL/api/"
echo "Extension Path: /app/extension"
echo ""
echo "Next steps:"
echo "  - Load the extension in Chrome"
echo "  - Click the extension icon to open the popup"
echo "  - Upload a product image to test AI analysis"
echo ""