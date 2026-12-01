import json
import argparse
import math
from pathlib import Path
from sqlalchemy import text
from sqlalchemy.dialects.postgresql import insert
from database.connection import engine
from models import Libro


RUTA_BASE = Path(__file__).resolve().parent.parent
RUTA_JSON = RUTA_BASE / "docs" / "clean_books.json"

TAMANO_LOTE = 1000


# Cargar el dataset limpio
def cargarLibros():

    with open(RUTA_JSON, "r", encoding="utf-8") as archivo:
        libros = json.load(archivo)

    if not isinstance(libros, list):
        raise ValueError("El dataset debe contener una lista de libros")

    return libros


# Adaptar los atributos del JSON al modelo ORM
def prepararLibro(libro):

    return {
        "idLibro": libro.get("id"),
        "titulo": libro.get("titulo"),
        "autor": libro.get("autor"),
        "sinopsis": libro.get("sinopsis"),
        "genero": libro.get("genero"),
        "generos": libro.get("generos") or [],
        "generos_originales": libro.get("generos_originales") or [],
        "idioma": libro.get("idioma"),
        "anio_publicacion": libro.get("anio_publicacion"),
        "fecha_primera_publicacion": libro.get("fecha_primera_publicacion"),
        "fecha_edicion": libro.get("fecha_edicion"),
        "paginas": libro.get("paginas"),
        "valoracion": libro.get("valoracion"),
        "cantidad_valoraciones": libro.get("cantidad_valoraciones", 0),
        "porcentaje_aceptacion": libro.get("porcentaje_aceptacion"),
        "portada": libro.get("portada"),
        "isbn": libro.get("isbn"),
        "saga": libro.get("saga"),
        "personajes": libro.get("personajes") or [],
        "ambientacion": libro.get("ambientacion") or [],
        "premios": libro.get("premios") or [],
        "editorial": libro.get("editorial"),
        "formato": libro.get("formato")
    }


# Validar los datos de un libro
def validarLibro(libro):

    errores = []

    campos_obligatorios = [
        "idLibro",
        "titulo",
        "autor",
        "genero",
        "idioma"
    ]

    for campo in campos_obligatorios:
        valor = libro[campo]

        if not isinstance(valor, str) or not valor.strip():
            errores.append(f"{campo} obligatorio o invalido")

    campos_texto = [
        "sinopsis",
        "fecha_primera_publicacion",
        "fecha_edicion",
        "portada",
        "isbn",
        "saga",
        "editorial",
        "formato"
    ]

    for campo in campos_texto:
        valor = libro[campo]

        if valor is not None and not isinstance(valor, str):
            errores.append(f"{campo} debe ser texto")

    campos_arreglo = [
        "generos",
        "generos_originales",
        "personajes",
        "ambientacion",
        "premios"
    ]

    for campo in campos_arreglo:

        valor = libro[campo]

        if not isinstance(valor, list):
            errores.append(f"{campo} debe ser una lista")

        elif not all(isinstance(elemento, str) for elemento in valor):
            errores.append(f"{campo} debe contener textos")

    anio = libro["anio_publicacion"]
    paginas = libro["paginas"]
    valoracion = libro["valoracion"]
    cantidad = libro["cantidad_valoraciones"]
    porcentaje = libro["porcentaje_aceptacion"]

    if anio is not None and type(anio) is not int:
        errores.append("Anio de publicacion invalido")

    if paginas is not None:
        if type(paginas) is not int or paginas <= 0:
            errores.append("Cantidad de paginas invalida")

    if valoracion is not None:
        if (
            type(valoracion) not in (int, float)
            or not math.isfinite(valoracion)
            or not 0 <= valoracion <= 5
        ):
            errores.append("Valoracion fuera del rango permitido")

    if type(cantidad) is not int or cantidad < 0:
        errores.append("Cantidad de valoraciones invalida")

    if porcentaje is not None:
        if (
            type(porcentaje) not in (int, float)
            or not math.isfinite(porcentaje)
            or not 0 <= porcentaje <= 100
        ):
            errores.append("Porcentaje de aceptacion invalido")

    return errores


# Preparar y validar todos los registros
def prepararCatalogo(libros):

    libros_validos = []
    libros_invalidos = []
    ids = set()

    for posicion, libro in enumerate(libros):

        if not isinstance(libro, dict):
            libros_invalidos.append({
                "id": posicion,
                "errores": ["El registro no es un objeto"]
            })
            continue

        datos = prepararLibro(libro)
        errores = validarLibro(datos)

        idLibro = datos["idLibro"]

        if isinstance(idLibro, str):
            if idLibro in ids:
                errores.append("Identificador duplicado")

            ids.add(idLibro)

        if errores:
            libros_invalidos.append({
                "id": idLibro,
                "errores": errores
            })

        else:
            libros_validos.append(datos)

    return libros_validos, libros_invalidos


# Importar los libros por lotes
def importarLibros(libros, motor=engine, baseEsperada="db_entre_paginas"):

    total = len(libros)
    insertados = 0

    tabla = Libro.__table__

    # Evitar duplicados por clave primaria
    consulta = insert(tabla).on_conflict_do_nothing(
        index_elements=[tabla.c.idLibro]
    ).returning(tabla.c.idLibro)

    # Una transaccion para toda la importacion
    with motor.begin() as conexion:

        nombre_db = conexion.execute(
            text("SELECT current_database()")
        ).scalar()

        # Verificar la base de datos de destino
        if nombre_db != baseEsperada:
            raise RuntimeError(
                f"Base de datos incorrecta: {nombre_db}"
            )

        print(f"\nBase de datos: {nombre_db}")

        for inicio in range(0, total, TAMANO_LOTE):

            lote = libros[inicio:inicio + TAMANO_LOTE]

            resultado = conexion.execute(consulta, lote)

            insertados += len(resultado.scalars().all())

            procesados = min(inicio + TAMANO_LOTE, total)

            print(f"Procesados: {procesados}/{total}")

    print("\nImportacion finalizada correctamente")
    print(f"Libros insertados: {insertados}")
    print(f"Libros existentes omitidos: {total - insertados}")
    
    return insertados


# Funcion principal
def main():

    parser = argparse.ArgumentParser(
        description="Importar el catalogo de Entre Paginas"
    )

    parser.add_argument(
        "--importar",
        action="store_true",
        help="Ejecutar la importacion en PostgreSQL"
    )

    argumentos = parser.parse_args()

    libros = cargarLibros()

    validos, invalidos = prepararCatalogo(libros)

    print("\nRESUMEN DEL DATASET")
    print(f"Total de libros: {len(libros)}")
    print(f"Libros validos: {len(validos)}")
    print(f"Libros invalidos: {len(invalidos)}")

    # Detener el proceso si existen errores
    if invalidos:

        print("\nPrimeros registros invalidos:")

        for libro in invalidos[:10]:
            print(libro)

        print("\nImportacion cancelada.")
        raise SystemExit(1)

    # Validar sin modificar la base de datos
    if not argumentos.importar:

        print("\nValidacion finalizada correctamente.")
        print("No se realizaron cambios en PostgreSQL.")
        return

    importarLibros(validos)


if __name__ == "__main__":
    main()
