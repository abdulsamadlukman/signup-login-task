from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv
import os

load_dotenv()

pw = os.getenv("password")

DB_URL = f"mysql+pymysql://root:{pw}@localhost:3306/scoop_backend"

engine = create_engine(DB_URL)

sessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()