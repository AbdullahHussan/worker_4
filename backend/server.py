from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, UploadFile, File
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import jwt
from passlib.context import CryptContext
import shutil

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create uploads directory if it doesn't exist
UPLOAD_DIR = ROOT_DIR / "uploads" / "projects"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# Predefined categories
DEFAULT_CATEGORIES = [
    "Plumber", "Electrician", "Mason", "Carpenter", 
    "Painter", "Cleaner", "Driver", "Gardener"
]

# Models
class UserRegister(BaseModel):
    email: EmailStr
    password: str
    name: str
    user_type: str  # "worker" or "hirer"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    name: str
    user_type: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class WorkerProject(BaseModel):
    title: str
    description: str
    completed_at: Optional[str] = None
    images: List[str] = []  # List of image filenames

class WorkerProfile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    skills: List[str] = []
    categories: List[str] = []
    work_industry: str = ""
    projects: List[WorkerProject] = []
    hourly_rate: Optional[float] = None
    daily_rate: Optional[float] = None
    location: str = ""
    bio: str = ""
    years_of_experience: float = 0.0
    average_rating: float = 0.0
    total_reviews: int = 0
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class WorkerProfileUpdate(BaseModel):
    skills: Optional[List[str]] = None
    categories: Optional[List[str]] = None
    work_industry: Optional[str] = None
    projects: Optional[List[WorkerProject]] = None
    hourly_rate: Optional[float] = None
    daily_rate: Optional[float] = None
    location: Optional[str] = None
    bio: Optional[str] = None
    years_of_experience: Optional[float] = None

class HirerProfile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    looking_for: List[str] = []  # Categories they're looking for
    location: str = ""
    budget_min: Optional[float] = None
    budget_max: Optional[float] = None
    description: str = ""
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class HirerProfileUpdate(BaseModel):
    looking_for: Optional[List[str]] = None
    location: Optional[str] = None
    budget_min: Optional[float] = None
    budget_max: Optional[float] = None
    description: Optional[str] = None

class Message(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    from_user_id: str
    to_user_id: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    read: bool = False

class MessageCreate(BaseModel):
    to_user_id: str
    message: str

class Review(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    worker_id: str
    hirer_id: str
    rating: int  # 1-5
    comment: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ReviewCreate(BaseModel):
    worker_id: str
    rating: int
    comment: str

class WorkerPublic(BaseModel):
    user_id: str
    name: str
    email: str
    skills: List[str]
    categories: List[str]
    work_industry: str
    projects: List[WorkerProject]
    hourly_rate: Optional[float]
    daily_rate: Optional[float]
    location: str
    bio: str
    years_of_experience: float
    average_rating: float
    total_reviews: int

# Helper functions
def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = await db.users.find_one({"id": user_id}, {"_id": 0})
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user

# File Upload Helper
ALLOWED_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.gif', '.webp'}
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB

def validate_image_file(filename: str, file_size: int):
    ext = Path(filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"Invalid file type. Allowed: {', '.join(ALLOWED_EXTENSIONS)}")
    if file_size > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File size exceeds 5MB limit")

# Image Upload Route
@api_router.post("/workers/projects/upload-image")
async def upload_project_image(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):
    if current_user['user_type'] != 'worker':
        raise HTTPException(status_code=403, detail="Only workers can upload project images")
    
    # Read file to get size
    contents = await file.read()
    file_size = len(contents)
    
    # Validate file
    validate_image_file(file.filename, file_size)
    
    # Generate unique filename
    file_ext = Path(file.filename).suffix.lower()
    unique_filename = f"{uuid.uuid4()}{file_ext}"
    file_path = UPLOAD_DIR / unique_filename
    
    # Save file
    with open(file_path, 'wb') as f:
        f.write(contents)
    
    return {"filename": unique_filename, "url": f"/uploads/projects/{unique_filename}"}

# Auth Routes
@api_router.post("/auth/register")
async def register(user_data: UserRegister):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    hashed_password = hash_password(user_data.password)
    user = User(
        email=user_data.email,
        name=user_data.name,
        user_type=user_data.user_type
    )
    
    user_dict = user.model_dump()
    user_dict['password'] = hashed_password
    user_dict['created_at'] = user_dict['created_at'].isoformat()
    
    await db.users.insert_one(user_dict)
    
    # Create profile based on user type
    if user_data.user_type == "worker":
        profile = WorkerProfile(user_id=user.id)
        profile_dict = profile.model_dump()
        profile_dict['updated_at'] = profile_dict['updated_at'].isoformat()
        await db.worker_profiles.insert_one(profile_dict)
    else:
        profile = HirerProfile(user_id=user.id)
        profile_dict = profile.model_dump()
        profile_dict['updated_at'] = profile_dict['updated_at'].isoformat()
        await db.hirer_profiles.insert_one(profile_dict)
    
    # Create access token
    access_token = create_access_token(data={"sub": user.id})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user.model_dump()
    }

@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user or not verify_password(credentials.password, user['password']):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": user['id']})
    user.pop('password', None)
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@api_router.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    current_user.pop('password', None)
    return current_user

# Worker Profile Routes
@api_router.get("/workers/profile")
async def get_worker_profile(current_user: dict = Depends(get_current_user)):
    if current_user['user_type'] != 'worker':
        raise HTTPException(status_code=403, detail="Only workers can access this")
    
    profile = await db.worker_profiles.find_one({"user_id": current_user['id']}, {"_id": 0})
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@api_router.put("/workers/profile")
async def update_worker_profile(profile_data: WorkerProfileUpdate, current_user: dict = Depends(get_current_user)):
    if current_user['user_type'] != 'worker':
        raise HTTPException(status_code=403, detail="Only workers can update this")
    
    update_data = profile_data.model_dump(exclude_unset=True)
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    
    result = await db.worker_profiles.update_one(
        {"user_id": current_user['id']},
        {"$set": update_data}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Profile not found")
    
    profile = await db.worker_profiles.find_one({"user_id": current_user['id']}, {"_id": 0})
    return profile

@api_router.get("/workers/{worker_id}")
async def get_worker_by_id(worker_id: str, current_user: dict = Depends(get_current_user)):
    profile = await db.worker_profiles.find_one({"user_id": worker_id}, {"_id": 0})
    if not profile:
        raise HTTPException(status_code=404, detail="Worker not found")
    
    user = await db.users.find_one({"id": worker_id}, {"_id": 0, "password": 0})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        **profile,
        "name": user['name'],
        "email": user['email']
    }

@api_router.get("/workers/search/list", response_model=List[WorkerPublic])
async def search_workers(
    category: Optional[str] = None,
    location: Optional[str] = None,
    min_rate: Optional[float] = None,
    max_rate: Optional[float] = None,
    current_user: dict = Depends(get_current_user)
):
    query = {}
    
    if category:
        query['categories'] = {"$in": [category]}
    
    if location:
        query['location'] = {"$regex": location, "$options": "i"}
    
    if min_rate is not None or max_rate is not None:
        rate_query = {}
        if min_rate is not None:
            rate_query['$gte'] = min_rate
        if max_rate is not None:
            rate_query['$lte'] = max_rate
        query['$or'] = [
            {"hourly_rate": rate_query},
            {"daily_rate": rate_query}
        ]
    
    profiles = await db.worker_profiles.find(query, {"_id": 0}).to_list(100)
    
    # Enrich with user data
    result = []
    for profile in profiles:
        user = await db.users.find_one({"id": profile['user_id']}, {"_id": 0, "password": 0})
        if user:
            result.append(WorkerPublic(
                user_id=profile['user_id'],
                name=user['name'],
                email=user['email'],
                skills=profile.get('skills', []),
                categories=profile.get('categories', []),
                work_industry=profile.get('work_industry', ''),
                projects=profile.get('projects', []),
                hourly_rate=profile.get('hourly_rate'),
                daily_rate=profile.get('daily_rate'),
                location=profile.get('location', ''),
                bio=profile.get('bio', ''),
                years_of_experience=profile.get('years_of_experience', 0.0),
                average_rating=profile.get('average_rating', 0.0),
                total_reviews=profile.get('total_reviews', 0)
            ))
    
    return result

@api_router.get("/workers/feed/list", response_model=List[WorkerPublic])
async def get_workers_feed(current_user: dict = Depends(get_current_user)):
    if current_user['user_type'] != 'hirer':
        raise HTTPException(status_code=403, detail="Only hirers can access feed")
    
    # Get hirer profile to match preferences
    hirer_profile = await db.hirer_profiles.find_one({"user_id": current_user['id']}, {"_id": 0})
    
    query = {}
    if hirer_profile and hirer_profile.get('looking_for'):
        query['categories'] = {"$in": hirer_profile['looking_for']}
    
    if hirer_profile and hirer_profile.get('location'):
        query['location'] = {"$regex": hirer_profile['location'], "$options": "i"}
    
    profiles = await db.worker_profiles.find(query, {"_id": 0}).sort("average_rating", -1).to_list(50)
    
    result = []
    for profile in profiles:
        user = await db.users.find_one({"id": profile['user_id']}, {"_id": 0, "password": 0})
        if user:
            result.append(WorkerPublic(
                user_id=profile['user_id'],
                name=user['name'],
                email=user['email'],
                skills=profile.get('skills', []),
                categories=profile.get('categories', []),
                work_industry=profile.get('work_industry', ''),
                projects=profile.get('projects', []),
                hourly_rate=profile.get('hourly_rate'),
                daily_rate=profile.get('daily_rate'),
                location=profile.get('location', ''),
                bio=profile.get('bio', ''),
                years_of_experience=profile.get('years_of_experience', 0.0),
                average_rating=profile.get('average_rating', 0.0),
                total_reviews=profile.get('total_reviews', 0)
            ))
    
    return result

# Hirer Profile Routes
@api_router.get("/hirers/profile")
async def get_hirer_profile(current_user: dict = Depends(get_current_user)):
    if current_user['user_type'] != 'hirer':
        raise HTTPException(status_code=403, detail="Only hirers can access this")
    
    profile = await db.hirer_profiles.find_one({"user_id": current_user['id']}, {"_id": 0})
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@api_router.put("/hirers/profile")
async def update_hirer_profile(profile_data: HirerProfileUpdate, current_user: dict = Depends(get_current_user)):
    if current_user['user_type'] != 'hirer':
        raise HTTPException(status_code=403, detail="Only hirers can update this")
    
    update_data = profile_data.model_dump(exclude_unset=True)
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    
    result = await db.hirer_profiles.update_one(
        {"user_id": current_user['id']},
        {"$set": update_data}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Profile not found")
    
    profile = await db.hirer_profiles.find_one({"user_id": current_user['id']}, {"_id": 0})
    return profile

# Messages Routes
@api_router.post("/messages")
async def send_message(message_data: MessageCreate, current_user: dict = Depends(get_current_user)):
    message = Message(
        from_user_id=current_user['id'],
        to_user_id=message_data.to_user_id,
        message=message_data.message
    )
    
    message_dict = message.model_dump()
    message_dict['created_at'] = message_dict['created_at'].isoformat()
    
    await db.messages.insert_one(message_dict)
    return message

@api_router.get("/messages/{other_user_id}")
async def get_messages(other_user_id: str, current_user: dict = Depends(get_current_user)):
    messages = await db.messages.find(
        {
            "$or": [
                {"from_user_id": current_user['id'], "to_user_id": other_user_id},
                {"from_user_id": other_user_id, "to_user_id": current_user['id']}
            ]
        },
        {"_id": 0}
    ).sort("created_at", 1).to_list(1000)
    
    return messages

@api_router.get("/messages/conversations/list")
async def get_conversations(current_user: dict = Depends(get_current_user)):
    # Get all messages involving current user
    messages = await db.messages.find(
        {
            "$or": [
                {"from_user_id": current_user['id']},
                {"to_user_id": current_user['id']}
            ]
        },
        {"_id": 0}
    ).sort("created_at", -1).to_list(1000)
    
    # Group by conversation partner
    conversations = {}
    for msg in messages:
        other_user_id = msg['to_user_id'] if msg['from_user_id'] == current_user['id'] else msg['from_user_id']
        
        if other_user_id not in conversations:
            user = await db.users.find_one({"id": other_user_id}, {"_id": 0, "password": 0})
            if user:
                conversations[other_user_id] = {
                    "user": user,
                    "last_message": msg['message'],
                    "last_message_time": msg['created_at'],
                    "unread": 0
                }
        
        # Count unread messages
        if msg['to_user_id'] == current_user['id'] and not msg.get('read', False):
            conversations[other_user_id]['unread'] += 1
    
    return list(conversations.values())

# Reviews Routes
@api_router.post("/reviews")
async def create_review(review_data: ReviewCreate, current_user: dict = Depends(get_current_user)):
    if current_user['user_type'] != 'hirer':
        raise HTTPException(status_code=403, detail="Only hirers can leave reviews")
    
    # Check if already reviewed
    existing = await db.reviews.find_one({
        "worker_id": review_data.worker_id,
        "hirer_id": current_user['id']
    })
    
    if existing:
        raise HTTPException(status_code=400, detail="You have already reviewed this worker")
    
    if review_data.rating < 1 or review_data.rating > 5:
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")
    
    review = Review(
        worker_id=review_data.worker_id,
        hirer_id=current_user['id'],
        rating=review_data.rating,
        comment=review_data.comment
    )
    
    review_dict = review.model_dump()
    review_dict['created_at'] = review_dict['created_at'].isoformat()
    
    await db.reviews.insert_one(review_dict)
    
    # Update worker's average rating
    all_reviews = await db.reviews.find({"worker_id": review_data.worker_id}, {"_id": 0}).to_list(1000)
    avg_rating = sum(r['rating'] for r in all_reviews) / len(all_reviews)
    
    await db.worker_profiles.update_one(
        {"user_id": review_data.worker_id},
        {"$set": {"average_rating": round(avg_rating, 2), "total_reviews": len(all_reviews)}}
    )
    
    return review

@api_router.get("/reviews/{worker_id}")
async def get_worker_reviews(worker_id: str, current_user: dict = Depends(get_current_user)):
    reviews = await db.reviews.find({"worker_id": worker_id}, {"_id": 0}).sort("created_at", -1).to_list(100)
    
    # Enrich with hirer names
    result = []
    for review in reviews:
        hirer = await db.users.find_one({"id": review['hirer_id']}, {"_id": 0, "password": 0})
        if hirer:
            result.append({
                **review,
                "hirer_name": hirer['name']
            })
    
    return result

# Categories Routes
@api_router.get("/categories")
async def get_categories():
    # Get all unique categories from worker profiles
    profiles = await db.worker_profiles.find({}, {"_id": 0, "categories": 1}).to_list(1000)
    
    all_categories = set(DEFAULT_CATEGORIES)
    for profile in profiles:
        all_categories.update(profile.get('categories', []))
    
    return {"categories": sorted(list(all_categories))}

# Include router
app.include_router(api_router)

# Mount static files for uploads
app.mount("/uploads", StaticFiles(directory=str(ROOT_DIR / "uploads")), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
