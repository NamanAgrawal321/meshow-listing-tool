#!/usr/bin/env python3
"""
Test script for Meesho Catalog Automation API
Tests the image analysis endpoint with a sample product image
"""

import requests
import json
import base64
import sys
from PIL import Image, ImageDraw
import io

def create_sample_product_image():
    """Create a simple sample product image for testing"""
    # Create a colorful product-like image
    img = Image.new('RGB', (400, 400), color='#f0f0f0')
    draw = ImageDraw.Draw(img)
    
    # Draw a simple product representation (e.g., a container/box)
    # Main product body
    draw.rectangle([100, 150, 300, 350], fill='#4a90e2', outline='#2d5a8f', width=3)
    
    # Lid/top
    draw.rectangle([90, 130, 310, 160], fill='#5ca3f5', outline='#2d5a8f', width=3)
    
    # Label area
    draw.rectangle([130, 200, 270, 280], fill='white', outline='#2d5a8f', width=2)
    
    # Save to bytes
    img_bytes = io.BytesIO()
    img.save(img_bytes, format='PNG')
    img_bytes.seek(0)
    
    return base64.b64encode(img_bytes.read()).decode('utf-8')

def test_api_health(api_url):
    """Test if API is responding"""
    print("🔍 Testing API health...")
    try:
        response = requests.get(f"{api_url}/")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ API is healthy: {data}")
            return True
        else:
            print(f"❌ API returned status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ API health check failed: {str(e)}")
        return False

def test_image_analysis(api_url):
    """Test product image analysis endpoint"""
    print("\n🖼️  Testing image analysis endpoint...")
    
    # Create sample image
    print("   Creating sample product image...")
    image_base64 = create_sample_product_image()
    
    # Prepare request
    payload = {
        "image_base64": image_base64
    }
    
    print(f"   Image size: {len(image_base64)} bytes (base64)")
    print(f"   Calling API: POST {api_url}/analyze-product")
    
    try:
        response = requests.post(
            f"{api_url}/analyze-product",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        if response.status_code == 200:
            data = response.json()
            print("\n✅ Image analysis successful!")
            print("\n📊 Results:")
            print(f"   SEO Title: {data['seo_title']}")
            print(f"   Category: {data['category']}")
            print(f"   Sub-Category: {data['sub_category']}")
            print(f"\n   Attributes ({len(data['attributes'])} found):")
            for attr in data['attributes'][:5]:  # Show first 5
                print(f"      • {attr['name']}: {attr['value']} (confidence: {attr['confidence']})")
            
            print(f"\n   Price Range:")
            print(f"      Min: ₹{data['price_range']['min']}")
            print(f"      Max: ₹{data['price_range']['max']}")
            print(f"      Recommended: ₹{data['price_range']['recommended']}")
            
            print(f"\n   Keywords:")
            print(f"      Primary: {', '.join(data['keywords']['primary'][:5])}")
            print(f"      Long-tail: {', '.join(data['keywords']['longtail'][:3])}")
            
            print(f"\n   Description (preview):")
            desc_preview = data['seo_description'][:150] + "..." if len(data['seo_description']) > 150 else data['seo_description']
            print(f"      {desc_preview}")
            
            return True
        else:
            print(f"\n❌ Analysis failed with status code: {response.status_code}")
            print(f"   Error: {response.text}")
            return False
            
    except requests.exceptions.Timeout:
        print("\n❌ Request timed out (>30 seconds)")
        print("   This might be due to AI model initialization. Try again.")
        return False
    except Exception as e:
        print(f"\n❌ Analysis failed: {str(e)}")
        return False

def main():
    # Get API URL from environment or use default
    api_url = "https://meesho-smart-catalog.preview.emergentagent.com/api"
    
    print("=" * 60)
    print("Meesho Catalog Automation - API Test")
    print("=" * 60)
    print(f"\nAPI URL: {api_url}")
    print()
    
    # Test API health
    if not test_api_health(api_url):
        print("\n⚠️  API is not responding. Please check:")
        print("   1. Backend server is running: sudo supervisorctl status backend")
        print("   2. API URL is correct")
        print("   3. Network connectivity")
        sys.exit(1)
    
    # Test image analysis
    if not test_image_analysis(api_url):
        print("\n⚠️  Image analysis test failed.")
        print("   Check backend logs: tail -f /var/log/supervisor/backend.*.log")
        sys.exit(1)
    
    print("\n" + "=" * 60)
    print("✅ All tests passed!")
    print("=" * 60)
    print("\nNext steps:")
    print("  1. Load the Chrome extension from /app/extension")
    print("  2. Upload a real product image")
    print("  3. Test the auto-fill feature on Meesho")
    print()

if __name__ == "__main__":
    main()
