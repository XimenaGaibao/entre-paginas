from repositories import repositoriesBooks
from collections import Counter

# Obtener libros con filtros
# Obtener libros con búsqueda, filtros, ordenamiento y paginación
def listar_libros(pagina=1, limite=20, genero=None, idioma=None, texto=None, orden=None):
    libros = repositoriesBooks.obtener_libros()

    # Buscar por título o autor
    if texto:
        libros = repositoriesBooks.buscar_libros(texto)

    # Filtrar por género
    if genero:
        libros = [
            libro for libro in libros
            if genero in libro["generos"]
        ]

    # Filtrar por idioma
    if idioma:
        libros = [
            libro for libro in libros
            if libro["idioma"] == idioma
        ]

    # Orden alfabético ascendente
    if orden == "titulo-asc":
        libros = sorted(
            libros,
            key=lambda libro: libro["titulo"].casefold()
        )

    # Orden alfabético descendente
    elif orden == "titulo-desc":
        libros = sorted(
            libros,
            key=lambda libro: libro["titulo"].casefold(),
            reverse=True
        )

    # Ordenar por año de publicación
    elif orden in ["recientes", "antiguos"]:

        # Separar los libros con y sin año de publicación
        con_anio = [
            libro for libro in libros
            if libro["anio_publicacion"] is not None
        ]

        sin_anio = [
            libro for libro in libros
            if libro["anio_publicacion"] is None
        ]

        libros = sorted(
            con_anio,
            key=lambda libro: libro["anio_publicacion"],
            reverse=orden == "recientes"
        ) + sin_anio

    # Ordenar por valoración
    elif orden == "valoracion":
        libros = sorted(
            libros,
            key=lambda libro: (
                libro["valoracion"]
                if libro["valoracion"] is not None
                else -1
            ),
            reverse=True
        )

    # Ordenar por popularidad
    elif orden == "popularidad":
        libros = sorted(
            libros,
            key=lambda libro: libro["cantidad_valoraciones"],
            reverse=True
        )

    # Calcular la paginación
    inicio = (pagina - 1) * limite
    fin = inicio + limite

    return {
        "total": len(libros),
        "pagina": pagina,
        "limite": limite,
        "total_paginas": (len(libros) + limite - 1) // limite,
        "libros": libros[inicio:fin]
    }
    
# Obtener los libros + populares
def libros_populares(limite=10):
    libros = repositoriesBooks.obtener_libros()
    
    return sorted(
        libros,
        key=lambda libro: libro["cantidad_valoraciones"],
        reverse=True
    )[:limite]
    

# Obtener los géneros principales ordenasos por frec
def obtener_generos():

    libros = repositoriesBooks.obtener_libros()

    generos = Counter(
        libro["genero"]
        for libro in libros
        if libro["genero"] !="Sin clasificar"
    )
    return [genero 
            for genero, cantidad in generos.most_common()]
    
# Buscar libros por autor o titulo
def buscar_libros(texto, limite=20, genero=None):
    resultados = repositoriesBooks.buscar_libros(texto)
    
    if genero:
        resultados = [
            libro for libro in resultados
            if genero in libro["generos"]    
        ]
    return resultados[:limite]

# Consultar libro especifico
def obtener_detalle_libro(id_libro):
    
    return repositoriesBooks.obtener_por_id(id_libro)

# Obtener los idiomas ordenados por frecuencia
def obtener_idiomas():

    libros = repositoriesBooks.obtener_libros()

    idiomas = Counter(
        libro["idioma"]
        for libro in libros
        if libro["idioma"]
        and libro["idioma"] != "Desconocido"
    )

    return [
        idioma
        for idioma, cantidad in idiomas.most_common()
    ]