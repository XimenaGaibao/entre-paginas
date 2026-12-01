
from fastapi import APIRouter, HTTPException, Query, Depends
from typing import Literal
from sqlalchemy.orm import Session

from database.connection import get_db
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
    texto: str | None = Query(None, max_length=200),
    orden: Literal[
        "titulo-asc",
        "titulo-desc",
        "recientes",
        "antiguos",
        "valoracion",
        "popularidad"
    ] | None = None,
    db: Session = Depends(get_db)
):

    return booksService.listar_libros(
        db, pagina, limite, genero, idioma, texto, orden
    )


# Libros populares
@router.get("/populares")
def libros_populares(
    limite: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):

    return booksService.libros_populares(db, limite)


# Obtener los generos literarios
@router.get("/generos")
def obtener_generos(
    db: Session = Depends(get_db)
):

    return booksService.obtener_generos(db)


# Obtener los idiomas disponibles
@router.get("/idiomas")
def obtener_idiomas(
    db: Session = Depends(get_db)
):

    return booksService.obtener_idiomas(db)


# Buscar libros
@router.get("/buscar")
def buscar_libros(
    texto: str = Query(..., min_length=1, max_length=200),
    limite: int = Query(20, ge=1, le=100),
    genero: str | None = None,
    db: Session = Depends(get_db)
):

    return booksService.buscar_libros(
        db, texto, limite, genero
    )


# Obtener detalle de un libro
@router.get("/{id_libro}")
def detalle_libro(
    id_libro: str,
    db: Session = Depends(get_db)
):

    libro = booksService.obtener_detalle_libro(
        db, id_libro
    )

    if libro is None:
        raise HTTPException(
            status_code=404,
            detail="Libro no encontrado"
        )

    return libro
