from fastapi.middleware.cors import CORSMiddleware


from fastapi import FastAPI, Depends, HTTPException, status, Response
from sqlalchemy.orm import Session
from typing import Optional, List
from db import sessionLocal, Base, engine
from models import User
from schemas import (UserCreate, UserOut, TokenResponse, LoginRequest)
from auth import hash_pwd, check_pwd

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows requests from Live Server (e.g., http://127.0.0.1:5500)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



Base.metadata.create_all(bind=engine)

def get_db():
    db = sessionLocal()
    try:
        yield db
    except:
        db.close()

@app.post("/register", response_model = UserOut)
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, details="Email already registered")

    hashed = hash_pwd(user.password)

    new_user = User(
        name = user.name,
        email = user.email,
        password_hash = hashed
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/login", response_model = TokenResponse)
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == credentials.email).first()
    if user is None:
        raise HTTPException(status_code = 401, details = "Invalid email or password")

    if not check_pwd(credentials.password, user.password_hash):
        raise HTTPException(status_code = 401, details = "Invalid email or password")

    return{
        "access_token": f"user_id_{user.id}",
        "token_type": "bearer"
    }