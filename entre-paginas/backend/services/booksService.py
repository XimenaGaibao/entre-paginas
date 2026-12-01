
from sqlalchemy.orm import Session

from repositories import repositoriesBooks


# Obtener libros con busqueda, filtros y paginacion
def listar_libros(
    db: Session,
    pagina=1,
    limite=20,
    genero=None,
    idioma=None,
    texto=None,
    orden=None
):

    return repositoriesBooks.listar_libros_bd(
        db,
        pagina,
        limite,
        genero,
        idioma,
        texto,
        orden
    )


# Obtener los libros mas populares
def libros_populares(db: Session, limite=10):

    return repositoriesBooks.libros_populares_bd(
        db, limite
    )


# Obtener los generos principales
def obtener_generos(db: Session):

    return repositoriesBooks.obtener_generos_bd(db)


# Buscar libros por autor o titulo
def buscar_libros(
    db: Session,
    texto,
    limite=20,
    genero=None
):

    return repositoriesBooks.buscar_libros_bd(
        db, texto, limite, genero
    )


# Consultar libro especifico
def obtener_detalle_libro(db: Session, id_libro):

    return repositoriesBooks.obtener_por_id_bd(
        db, id_libro
    )


# Obtener los idiomas ordenados por frecuencia
def obtener_idiomas(db: Session):

    return repositoriesBooks.obtener_idiomas_bd(db)
