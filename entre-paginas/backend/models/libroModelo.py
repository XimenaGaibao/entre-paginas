from sqlalchemy import Text, Integer, Float, CheckConstraint
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped, mapped_column

from database.connection import Base


class Libro(Base):
    
    __tablename__ = "libros"
    
    #Restricciones de loo datos
    __table_args__ = (
        CheckConstraint("paginas>0", name="check_paginas_libro"),
        CheckConstraint("valoracion BETWEEN 0 AND 5", name="check_valoracion_libro"),
        CheckConstraint("cantidad_valoraciones >=0", name="check_cantidad_valoraciones"),
        CheckConstraint("porcentaje_aceptacion BETWEEN 0 AND 100", name="check_porcentaje_aceptacion"),
    )
    
    idLibro: Mapped[str] =mapped_column(
        Text,
        primary_key=True
    )
    titulo: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )
    autor: Mapped[str] = mapped_column(Text, nullable=False)
    sinopsis: Mapped[str | None] = mapped_column(Text)
    genero: Mapped[str] = mapped_column(Text, index=True)

     # Arreglos de etiquetas literarias
    generos: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list
    )

    generos_originales: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list
    )

    idioma: Mapped[str] = mapped_column(Text, index=True)

    # Informacion de publicacion
    anio_publicacion: Mapped[int | None] = mapped_column(Integer)
    fecha_primera_publicacion: Mapped[str | None] = mapped_column(Text)
    fecha_edicion: Mapped[str | None] = mapped_column(Text)

    paginas: Mapped[int | None] = mapped_column(Integer)

    # Valoraciones de los lectores
    valoracion: Mapped[float | None] = mapped_column(Float)

    cantidad_valoraciones: Mapped[int] = mapped_column(
        Integer,
        default=0
    )

    porcentaje_aceptacion: Mapped[float | None] = mapped_column(Float)

    # Informacion bibliografica
    portada: Mapped[str | None] = mapped_column(Text)
    isbn: Mapped[str | None] = mapped_column(Text)
    saga: Mapped[str | None] = mapped_column(Text)

    personajes: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list
    )

    ambientacion: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list
    )

    premios: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list
    )

    editorial: Mapped[str | None] = mapped_column(Text)
    formato: Mapped[str | None] = mapped_column(Text)
    
    