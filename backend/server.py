from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import re
import json
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage, ImageContent
import base64

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Models
class ImageAnalysisRequest(BaseModel):
    image_base64: str
    
class ProductAttribute(BaseModel):
    name: str
    value: str
    confidence: str = "high"

class KeywordSet(BaseModel):
    primary: List[str]
    longtail: List[str]
    category: List[str]
    usage: List[str]
    feature: List[str]

class PriceRange(BaseModel):
    min: int
    max: int
    recommended: int
    currency: str = "INR"

class ImageAnalysisResponse(BaseModel):
    seo_title: str
    seo_description: str
    attributes: List[ProductAttribute]
    keywords: KeywordSet
    price_range: PriceRange
    category: str
    sub_category: str

class ProductListing(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    seo_title: str
    seo_description: str
    attributes: List[dict]
    keywords: dict
    price_range: dict
    category: str
    sub_category: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Helper function to extract JSON from AI response
def extract_json_from_text(text: str) -> dict:
    """Extract JSON from markdown code blocks or plain text"""
    # Try to find JSON in markdown code blocks
    json_match = re.search(r'```(?:json)?\s*({.*?})\s*```', text, re.DOTALL)
    if json_match:
        return json.loads(json_match.group(1))
    
    # Try to find raw JSON
    json_match = re.search(r'{.*}', text, re.DOTALL)
    if json_match:
        return json.loads(json_match.group(0))
    
    raise ValueError("No valid JSON found in response")

@api_router.post("/analyze-product", response_model=ImageAnalysisResponse)
async def analyze_product_image(request: ImageAnalysisRequest):
    """Analyze product image using Gemini Vision AI and generate SEO content"""
    try:
        api_key = os.environ.get('EMERGENT_LLM_KEY')
        if not api_key:
            raise HTTPException(status_code=500, detail="API key not configured")
        
        # Initialize Gemini chat with vision capabilities
        chat = LlmChat(
            api_key=api_key,
            session_id=f"product-analysis-{uuid.uuid4()}",
            system_message="""You are an expert e-commerce product analyst specializing in Meesho catalog optimization.
Your task is to analyze product images and generate SEO-optimized listing content that ranks well on Meesho search.

Focus on:
1. Indian e-commerce buyer search patterns
2. Hinglish keywords (English with Indian context)
3. Meesho-style high-conversion titles
4. Feature-rich descriptions with benefits
5. Accurate attribute detection
6. Competitive price estimation for Indian market

Always respond with valid JSON only, no additional text."""
        ).with_model("gemini", "gemini-3-flash-preview")
        
        # Create image content
        image_content = ImageContent(image_base64=request.image_base64)
        
        # Create comprehensive prompt for product analysis
        prompt = """Analyze this product image in detail and generate a complete Meesho catalog listing.

Provide your response as a JSON object with this exact structure:
{
  "seo_title": "A 60-80 character SEO-optimized title with high-intent keywords, category, features, and usage context. Make it Meesho-style catchy.",
  "seo_description": "A 200-300 word conversion-focused description with bullet points, features, benefits, use cases, material details, and durability info. Include maximum relevant keywords naturally.",
  "category": "Main product category (e.g., Home & Kitchen, Fashion, Electronics, Kids & Baby, Sports & Fitness)",
  "sub_category": "Specific sub-category (e.g., Kitchen Storage, Women's Tops, Mobile Accessories)",
  "attributes": [
    {"name": "Color", "value": "detected color", "confidence": "high"},
    {"name": "Material", "value": "detected material", "confidence": "high"},
    {"name": "Product Type", "value": "specific type", "confidence": "high"},
    {"name": "Set Quantity", "value": "number of pieces", "confidence": "medium"},
    {"name": "Usage", "value": "primary use case", "confidence": "high"},
    {"name": "Design Style", "value": "style description", "confidence": "medium"},
    {"name": "Target Audience", "value": "who it's for", "confidence": "high"}
  ],
  "keywords": {
    "primary": ["5-7 main high-volume search keywords"],
    "longtail": ["5-7 long-tail specific search phrases"],
    "category": ["3-5 category-related keywords"],
    "usage": ["3-5 usage/context keywords"],
    "feature": ["3-5 feature/benefit keywords"]
  },
  "price_range": {
    "min": 100,
    "max": 500,
    "recommended": 299,
    "currency": "INR"
  }
}

Ensure all fields are filled with intelligent predictions based on the image. Be specific and accurate."""
        
        # Send message with image
        user_message = UserMessage(
            text=prompt,
            file_contents=[image_content]
        )
        
        response = await chat.send_message(user_message)
        
        # Parse JSON response
        try:
            result = extract_json_from_text(response)
        except (json.JSONDecodeError, ValueError) as e:
            logger.error(f"Failed to parse AI response: {response}")
            raise HTTPException(
                status_code=500, 
                detail=f"Failed to parse AI response: {str(e)}"
            )
        
        # Convert to response model
        return ImageAnalysisResponse(
            seo_title=result['seo_title'],
            seo_description=result['seo_description'],
            category=result['category'],
            sub_category=result['sub_category'],
            attributes=[
                ProductAttribute(**attr) for attr in result['attributes']
            ],
            keywords=KeywordSet(**result['keywords']),
            price_range=PriceRange(**result['price_range'])
        )
        
    except Exception as e:
        logger.error(f"Error analyzing product: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/save-listing", response_model=ProductListing)
async def save_product_listing(listing_data: dict):
    """Save product listing to database"""
    try:
        listing = ProductListing(**listing_data)
        doc = listing.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.product_listings.insert_one(doc)
        return listing
        
    except Exception as e:
        logger.error(f"Error saving listing: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/listings", response_model=List[ProductListing])
async def get_listings():
    """Get all saved product listings"""
    listings = await db.product_listings.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    
    for listing in listings:
        if isinstance(listing['created_at'], str):
            listing['created_at'] = datetime.fromisoformat(listing['created_at'])
    
    return listings

@api_router.get("/")
async def root():
    return {"message": "Meesho Catalog Automation API", "version": "1.0.0"}

@api_router.get("/download-extension")
async def download_extension():
    """Download the Chrome extension as a ZIP file"""
    from fastapi.responses import FileResponse
    import os
    
    zip_path = "/app/meesho-extension.zip"
    
    if not os.path.exists(zip_path):
        raise HTTPException(status_code=404, detail="Extension package not found")
    
    return FileResponse(
        zip_path,
        media_type="application/zip",
        filename="meesho-extension.zip"
    )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()