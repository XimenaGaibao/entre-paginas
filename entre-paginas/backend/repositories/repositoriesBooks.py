import json
from pathlib import Path


# Ubicacion de clean_books
RUTA_BASE = Path(__file__).resolve().parent.parent
RUTA_LIBROS = RUTA_BASE/"docs"/"clean_books.json"

# Cargar el catalogo
def cargar_catalogo():
    with open(RUTA_LIBROS, encoding="utf-8") as archivo:
        return json.load(archivo)
    
# Cargar los libros al importar el modulo
libros = cargar_catalogo()

# Diccionario para consultar los libros por id
libros_por_id = {
    libro["id"]: libro for libro in libros
}

# Obterner todos
def obtener_libros():
    return libros


# Obtener un libro por su id
def obtener_por_id(id_libro):
    return libros_por_id.get(id_libro)

# Buscar libros por autor o titulo
def buscar_libros(texto):
    texto = texto.strip().casefold()
    
    return [
        libro for libro in libros
        if texto in libro["titulo"].casefold()
        or texto in libro["autor"].casefold()
    ]