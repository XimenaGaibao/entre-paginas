
import uuid
import pytest

from sqlalchemy import select, func, delete
from sqlalchemy.exc import IntegrityError

from database.connection import engine
from models import Libro

from scripts.importarLibros import (
    prepararLibro,
    validarLibro,
    prepararCatalogo,
    importarLibros
)


# Crear un registro con la estructura del JSON
@pytest.fixture
def libroJSON():

    return {
        "id": f"importacion_{uuid.uuid4().hex}",
        "titulo": "Libro de prueba",
        "autor": "Autor de prueba",
        "sinopsis": "Sinopsis de prueba",
        "genero": "Fantasy",
        "generos": ["Fantasy"],
        "generos_originales": ["Fantasy", "Adventure"],
        "idioma": "Spanish",
        "anio_publicacion": 2020,
        "fecha_primera_publicacion": None,
        "fecha_edicion": None,
        "paginas": 250,
        "valoracion": 4.5,
        "cantidad_valoraciones": 100,
        "porcentaje_aceptacion": 90.0,
        "portada": None,
        "isbn": None,
        "saga": None,
        "personajes": [],
        "ambientacion": [],
        "premios": [],
        "editorial": None,
        "formato": None
    }


# Limpiar los libros insertados por estas pruebas
@pytest.fixture
def limpiarImportacion(verificar_base_datos):

    ids = []

    yield ids

    if ids:
        with engine.begin() as conexion:
            conexion.execute(
                delete(Libro).where(
                    Libro.idLibro.in_(ids)
                )
            )


# PRUEBAS DE TRANSFORMACION

# Comprobar el cambio de id a idLibro
def test_preparar_libro(libroJSON):

    resultado = prepararLibro(libroJSON)

    assert resultado["idLibro"] == libroJSON["id"]
    assert resultado["titulo"] == libroJSON["titulo"]
    assert "id" not in resultado
    assert len(resultado) == 23


# Comprobar el tratamiento de arreglos nulos
def test_arreglos_nulos(libroJSON):

    campos = [
        "generos",
        "generos_originales",
        "personajes",
        "ambientacion",
        "premios"
    ]

    for campo in campos:
        libroJSON[campo] = None

    resultado = prepararLibro(libroJSON)

    for campo in campos:
        assert resultado[campo] == []


# PRUEBAS DE VALIDACION

# Comprobar un libro valido
def test_libro_valido(libroJSON):

    datos = prepararLibro(libroJSON)

    assert validarLibro(datos) == []


# Comprobar campos obligatorios
@pytest.mark.parametrize(
    "campo",
    ["id", "titulo", "autor", "genero", "idioma"]
)
def test_campos_obligatorios(libroJSON, campo):

    libroJSON[campo] = None

    datos = prepararLibro(libroJSON)

    assert len(validarLibro(datos)) > 0


# Comprobar valoraciones invalidas
@pytest.mark.parametrize("valoracion", [-1, 6])
def test_valoracion_invalida(libroJSON, valoracion):

    libroJSON["valoracion"] = valoracion

    datos = prepararLibro(libroJSON)

    assert len(validarLibro(datos)) > 0


# Comprobar cantidades de paginas invalidas
@pytest.mark.parametrize("paginas", [-10, 0])
def test_paginas_invalidas(libroJSON, paginas):

    libroJSON["paginas"] = paginas

    datos = prepararLibro(libroJSON)

    assert len(validarLibro(datos)) > 0


# Comprobar cantidades de valoraciones invalidas
def test_cantidad_valoraciones_invalida(libroJSON):

    libroJSON["cantidad_valoraciones"] = -1

    datos = prepararLibro(libroJSON)

    assert len(validarLibro(datos)) > 0


# Comprobar porcentajes invalidos
@pytest.mark.parametrize("porcentaje", [-1, 101])
def test_porcentaje_invalido(libroJSON, porcentaje):

    libroJSON["porcentaje_aceptacion"] = porcentaje

    datos = prepararLibro(libroJSON)

    assert len(validarLibro(datos)) > 0


# Comprobar tipos incorrectos
def test_tipo_dato_invalido(libroJSON):

    libroJSON["paginas"] = "250"

    datos = prepararLibro(libroJSON)

    assert len(validarLibro(datos)) > 0


# PRUEBAS DEL CATALOGO

# Comprobar identificadores duplicados
def test_ids_duplicados(libroJSON):

    catalogo = [
        libroJSON,
        libroJSON.copy()
    ]

    validos, invalidos = prepararCatalogo(catalogo)

    assert len(validos) == 1
    assert len(invalidos) == 1
    assert "Identificador duplicado" in invalidos[0]["errores"]


# Comprobar registros con formato incorrecto
def test_registro_invalido():

    catalogo = ["Libro incorrecto", None, 123]

    validos, invalidos = prepararCatalogo(catalogo)

    assert len(validos) == 0
    assert len(invalidos) == 3


# Separar libros validos e invalidos
def test_catalogo_mixto(libroJSON):

    libroInvalido = libroJSON.copy()
    libroInvalido["id"] = f"invalido_{uuid.uuid4().hex}"
    libroInvalido["titulo"] = None

    catalogo = [libroJSON, libroInvalido]

    validos, invalidos = prepararCatalogo(catalogo)

    assert len(validos) == 1
    assert len(invalidos) == 1


# PRUEBAS DE INTEGRACION CON POSTGRESQL

# Comprobar la insercion de un libro
def test_importar_libro(libroJSON, limpiarImportacion):

    datos = prepararLibro(libroJSON)

    limpiarImportacion.append(datos["idLibro"])

    insertados = importarLibros(
        [datos],
        motor=engine,
        baseEsperada="db_EP_test"
    )

    assert insertados == 1

    with engine.connect() as conexion:

        cantidad = conexion.execute(
            select(func.count())
            .select_from(Libro)
            .where(Libro.idLibro == datos["idLibro"])
        ).scalar()

        assert cantidad == 1


# Comprobar que importar dos veces no genera duplicados
def test_importacion_repetida(libroJSON, limpiarImportacion):

    datos = prepararLibro(libroJSON)

    limpiarImportacion.append(datos["idLibro"])

    primera = importarLibros(
        [datos],
        motor=engine,
        baseEsperada="db_EP_test"
    )

    segunda = importarLibros(
        [datos],
        motor=engine,
        baseEsperada="db_EP_test"
    )

    assert primera == 1
    assert segunda == 0

    with engine.connect() as conexion:

        cantidad = conexion.execute(
            select(func.count())
            .select_from(Libro)
            .where(Libro.idLibro == datos["idLibro"])
        ).scalar()

        assert cantidad == 1


# Comprobar que una importacion fallida se revierte
def test_rollback_importacion(libroJSON, limpiarImportacion):

    valido = prepararLibro(libroJSON)

    invalido = valido.copy()
    invalido["idLibro"] = f"invalido_{uuid.uuid4().hex}"
    invalido["paginas"] = -10

    ids = [valido["idLibro"], invalido["idLibro"]]

    limpiarImportacion.extend(ids)

    with pytest.raises(IntegrityError):

        importarLibros(
            [valido, invalido],
            motor=engine,
            baseEsperada="db_EP_test"
        )

    with engine.connect() as conexion:

        cantidad = conexion.execute(
            select(func.count())
            .select_from(Libro)
            .where(Libro.idLibro.in_(ids))
        ).scalar()

        assert cantidad == 0


# Impedir importaciones en una base incorrecta
def test_base_datos_incorrecta(libroJSON):

    datos = prepararLibro(libroJSON)

    with pytest.raises(RuntimeError, match="Base de datos incorrecta"):

        importarLibros(
            [datos],
            motor=engine,
            baseEsperada="db_incorrecta"
        )
