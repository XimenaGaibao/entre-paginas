import os 
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker, DeclarativeBase

# Cargar las variables de entorno desde backend/.env
RUTA_BASE = Path(__file__).resolve().parent.parent

load_dotenv(RUTA_BASE / ".env", override=True)

# Configurar la conexion con PostgreSQL
DATABASE_URL = URL.create(
    drivername="postgresql+psycopg",
    username=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    host=os.getenv("DB_HOST"),
    port=int(os.getenv("DB_PORT", "5432")),
    database=os.getenv("DB_NAME")
)

# cREAR motor de conexion
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

# Configurar las sesiones de la bd
SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)

# Clase base para los modelos ORM
class Base(DeclarativeBase):
    pass

# Obtener una sesion de la bd
def get_db():
    db = SessionLocal()
    
    try:
        yield db
    finally:
        db.close()