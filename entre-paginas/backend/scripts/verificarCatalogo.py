import json

from pathlib import Path
from sqlalchemy import select

from database.connection import SessionLocal
from models import Libro

RUTA_BASE = Path(__file__).resolve().parent.parent
RUTA_IDS = RUTA_BASE / "docs" / "ids_modelo.json"
RUTA_CATALOGO = RUTA_BASE / "docs" / "clean_books.json"

def verificarCatalogo():
    # Cargar los ids del modelo
    with open(RUTA_IDS, encoding="utf-8") as archivo:
        datosModelo = json.load(archivo)
        idsModelo = {libro["id"] for libro in datosModelo}

    # Cargar ids del dataset limpio
    with open(RUTA_CATALOGO, encoding="utf-8") as archivo:
        libros = json.load(archivo)
        idsCatalogo = {libro["id"] for libro in libros}
        
    # Consultar ids en la bd
    with SessionLocal() as db:
        idsBD = set(db.scalars(select(Libro.idLibro)).all())

    # Verificar que todos los ids del modelo estén en el catálogo
    faltantes_modelo = idsModelo - idsBD
    faltantes_catalogo = idsCatalogo - idsBD
    libros_adicionales = idsBD - idsCatalogo
    
    print(f"Total libros en el dataset: {len(idsCatalogo)}")
    print(f"Libros en la base de datos: {len(idsBD)}")
    print(f"Libros del modelo: {len(idsModelo)}")
    
    print(f"Libros del modelo faltantes: {len(faltantes_modelo)}")
    print(f"Libros del catálogo faltantes: {len(faltantes_catalogo)}")
    print(f"Libros adicionales en la base de datos: {len(libros_adicionales)}")
    
    if faltantes_modelo:
        print("Ejemplos:", list(faltantes_modelo)[:10])

    if faltantes_modelo or faltantes_catalogo:
        print("\nSe encontraron inconsistencias.")
        raise SystemExit(1)

    print("\nCatalogo compatible con el modelo TF-IDF.")


if __name__ == "__main__":
    verificarCatalogo()