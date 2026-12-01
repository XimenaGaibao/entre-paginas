import os
import uuid
import pytest

from sqlalchemy import text
from sqlalchemy.orm import Session

# Seleccionar el entorno de pruebas
os.environ["ENV_FILE"] = ".env.test"

from database.connection import engine
from models import Usuario, Libro


# Verificar que estamos utilizando la base de pruebas
@pytest.fixture(scope="session", autouse=True)
def verificar_base_datos():

    if engine.url.database != "db_EP_test":
        pytest.exit("Conexion incorrecta. Pruebas canceladas.")

    with engine.connect() as conexion:

        nombre = conexion.execute(
            text("SELECT current_database()")
        ).scalar()

        if nombre != "db_EP_test":
            pytest.exit("No se esta utilizando la base de pruebas.")


# Crear una sesion independiente para cada prueba
@pytest.fixture
def db():

    with engine.connect() as conexion:

        transaccion = conexion.begin()

        sesion = Session(
            bind=conexion,
            join_transaction_mode="create_savepoint"
        )

        try:
            yield sesion

        finally:
            sesion.close()
            transaccion.rollback()


# Crear un usuario ficticio
@pytest.fixture
def usuario(db):

    usuario = Usuario(
        nombre="Usuario de prueba",
        correo=f"prueba_{uuid.uuid4().hex}@example.com",
        contrasena="hash_ficticio"
    )

    db.add(usuario)
    db.flush()

    return usuario


# Crear un libro ficticio
@pytest.fixture
def libro(db):

    libro = Libro(
        idLibro=f"libro_prueba_{uuid.uuid4().hex}",
        titulo="Libro de prueba",
        autor="Autor de prueba",
        sinopsis="Sinopsis utilizada para las pruebas",
        genero="Fantasia",
        generos=["Fantasia"],
        idioma="Spanish",
        paginas=250,
        valoracion=4.5,
        cantidad_valoraciones=100
    )

    db.add(libro)
    db.flush()

    return libro