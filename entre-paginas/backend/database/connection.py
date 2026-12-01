import os
from pathlib import Path
from dotenv import load_dotenv,  dotenv_values
from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker, DeclarativeBase

# Ruta base del backend
RUTA_BASE = Path(__file__).resolve().parent.parent

# Seleccionar el archivo de entorno
ARCHIVO_ENV = os.getenv("ENV_FILE", ".env")
RUTA_ENV = RUTA_BASE / ARCHIVO_ENV

# Verificar la configuracion de pruebas
if ARCHIVO_ENV == ".env.test":

    if not RUTA_ENV.is_file():
        raise RuntimeError("No existe el archivo .env.test")

    if dotenv_values(RUTA_ENV).get("DB_NAME") != "db_EP_test":
        raise RuntimeError("Base de datos de pruebas incorrecta")

# Cargar las variables de entorno
load_dotenv(RUTA_ENV, override=True)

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