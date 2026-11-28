from fastapi import APIRouter, HTTPException, Query
from typing import Literal
from services import booksService

router = APIRouter(
    prefix="/libros",
    tags=["libros"]
)


# Listar libros
@router.get("")
def listar_libros(
    pagina: int = Query(1, ge=1),
    limite: int = Query(20, ge=1, le=100),
    genero: str | None = None,
    idioma: str | None = None,
    texto: str | None = None,
    orden: Literal[
        "titulo-asc",
        "titulo-desc",
        "recientes",
        "antiguos",
        "valoracion",
        "popularidad"
    ] | None = None
):

    return booksService.listar_libros(
        pagina, limite, genero, idioma, texto, orden
    )


# Libros populares
@router.get("/populares")
def libros_populares(limite: int = Query(10, ge=1, le=100)):
    return booksService.libros_populares(limite)


# Obtener los géneros literarios
@router.get("/generos")
def obtener_generos():
    return booksService.obtener_generos()


# Obtener los idiomas disponibles
@router.get("/idiomas")
def obtener_idiomas():
    return booksService.obtener_idiomas()


# Buscar libros
@router.get("/buscar")
def buscar_libros(
    texto: str = Query(..., min_length=1),
    limite: int = Query(20, ge=1, le=100),
    genero: str | None = None
):
    return booksService.buscar_libros(texto, limite, genero)


# Obtener detalle de un libro
@router.get("/{id_libro}")
def detalle_libro(id_libro: str):

    libro = booksService.obtener_detalle_libro(id_libro)

    if libro is None:
        raise HTTPException(
            status_code=404,
            detail="Libro no encontrado"
        )

    return libro