from sqlalchemy import select, func, or_
from sqlalchemy.orm import Session
from models import Libro

    
# Consultar en la base de datos
#Convertir modelo al formato de la API
def convertir_libro(libro):
    datos = {
        columna.key: getattr(libro, columna.key)
        for columna in Libro.__mapper__.column_attrs
    }
    
    # Mantiene el id del front
    datos["id"] = datos.pop("idLibro")
    
    return datos

# Aplicar filtros
def filtrar_libros(consulta, genero=None, idioma=None, texto=None):
    
    if texto and texto.strip():
        texto = texto.strip()
        
        consulta = consulta.where(
            or_(
                Libro.titulo.icontains(texto, autoescape=True),
                Libro.autor.icontains(texto, autoescape=True)
            )
        )
        
    if genero:
        consulta = consulta.where(Libro.generos.contains([genero]))
        
    if idioma:
        consulta = consulta.where(Libro.idioma == idioma)
    
    return consulta

# Aplicar el ordenamiento
def aplicar_orden(consulta, orden=None):

    # Orden alfabetico ascendente
    if orden == "titulo-asc":
        consulta = consulta.order_by(
            func.lower(Libro.titulo).asc()
        )

    # Orden alfabetico descendente
    elif orden == "titulo-desc":
        consulta = consulta.order_by(
            func.lower(Libro.titulo).desc()
        )

    # Libros recientes
    elif orden == "recientes":
        consulta = consulta.order_by(
            Libro.anio_publicacion.desc().nulls_last()
        )

    # Libros antiguos
    elif orden == "antiguos":
        consulta = consulta.order_by(
            Libro.anio_publicacion.asc().nulls_last()
        )

    # Ordenar por valoracion
    elif orden == "valoracion":
        consulta = consulta.order_by(
            Libro.valoracion.desc().nulls_last()
        )

    # Ordenar por popularidad
    elif orden == "popularidad":
        consulta = consulta.order_by(
            Libro.cantidad_valoraciones.desc()
        )

    # Mantener un orden estable en la paginacion
    return consulta.order_by(Libro.idLibro.asc())


# Obtener libros con filtros, orden y paginacion
def listar_libros_bd(
    db: Session,
    pagina=1,
    limite=20,
    genero=None,
    idioma=None,
    texto=None,
    orden=None
):

    # Consultar la cantidad total de libros filtrados
    consulta_total = select(func.count()).select_from(Libro)

    consulta_total = filtrar_libros(
        consulta_total, genero, idioma, texto
    )

    total = db.scalar(consulta_total)

    # Consultar los libros
    consulta = select(Libro)

    consulta = filtrar_libros(
        consulta, genero, idioma, texto
    )

    consulta = aplicar_orden(consulta, orden)

    # Aplicar paginacion
    inicio = (pagina - 1) * limite

    consulta = consulta.offset(inicio).limit(limite)

    libros = db.scalars(consulta).all()

    return {
        "total": total,
        "pagina": pagina,
        "limite": limite,
        "total_paginas": (total + limite - 1) // limite,
        "libros": [
            convertir_libro(libro)
            for libro in libros
        ]
    }


# Obtener un libro por su id
def obtener_por_id_bd(db: Session, id_libro):

    libro = db.get(Libro, id_libro)

    if libro is None:
        return None

    return convertir_libro(libro)


# Buscar libros por autor o titulo
def buscar_libros_bd(
    db: Session,
    texto,
    limite=20,
    genero=None
):

    consulta = select(Libro)

    consulta = filtrar_libros(
        consulta,
        genero=genero,
        texto=texto
    )

    consulta = aplicar_orden(consulta)

    consulta = consulta.limit(limite)

    libros = db.scalars(consulta).all()

    return [
        convertir_libro(libro)
        for libro in libros
    ]


# Obtener los libros mas populares
def libros_populares_bd(db: Session, limite=10):

    consulta = (
        select(Libro)
        .order_by(
            Libro.cantidad_valoraciones.desc(),
            Libro.idLibro.asc()
        )
        .limit(limite)
    )

    libros = db.scalars(consulta).all()

    return [
        convertir_libro(libro)
        for libro in libros
    ]


# Obtener los generos ordenados por frecuencia
def obtener_generos_bd(db: Session):

    cantidad = func.count()

    consulta = (
        select(Libro.genero, cantidad)
        .where(Libro.genero != "Sin clasificar")
        .group_by(Libro.genero)
        .order_by(
            cantidad.desc(),
            Libro.genero.asc()
        )
    )

    resultados = db.execute(consulta).all()

    return [
        genero
        for genero, cantidad in resultados
    ]


# Obtener los idiomas ordenados por frecuencia
def obtener_idiomas_bd(db: Session):

    cantidad = func.count()

    consulta = (
        select(Libro.idioma, cantidad)
        .where(
            Libro.idioma != "Desconocido",
            Libro.idioma != ""
        )
        .group_by(Libro.idioma)
        .order_by(
            cantidad.desc(),
            Libro.idioma.asc()
        )
    )

    resultados = db.execute(consulta).all()

    return [
        idioma
        for idioma, cantidad in resultados
    ]

# Obtener la info para el recomendador
def obtener_libros_bd (db: Session):
    
    consulta = select(
        Libro.idLibro.label("id"),
        Libro.titulo,
        Libro.autor,
        Libro.genero,
        Libro.generos,
        Libro.idioma,
        Libro.valoracion,
        Libro.portada
    )
    
    resultados = db.execute(consulta).mappings().all()
    
    return [dict(libro) for libro in resultados]