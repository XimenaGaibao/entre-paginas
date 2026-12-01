import uuid
import pytest

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from models import (
    Usuario,
    Libro,
    Biblioteca,
    Preferencia,
    LibroFavorito
)


# PRUEBAS DE USUARIO

# Comprobar la creacion de un usuario
def test_crear_usuario(db, usuario):

    resultado = db.get(Usuario, usuario.idUsuario)

    assert resultado is not None
    assert resultado.nombre == "Usuario de prueba"
    assert resultado.estado is True
    assert resultado.fechaRegistro is not None


# Impedir correos duplicados
def test_correo_duplicado(db, usuario):

    duplicado = Usuario(
        nombre="Otro usuario",
        correo=usuario.correo,
        contrasena="otro_hash_ficticio"
    )

    db.add(duplicado)

    with pytest.raises(IntegrityError) as error:
        db.flush()

    assert error.value.orig.sqlstate == "23505"


# PRUEBAS DE LIBRO

# Comprobar la creacion de un libro
def test_crear_libro(db, libro):

    resultado = db.get(Libro, libro.idLibro)

    assert resultado is not None
    assert resultado.titulo == "Libro de prueba"
    assert resultado.paginas == 250
    assert resultado.valoracion == 4.5


# Impedir valoraciones invalidas
@pytest.mark.parametrize("valoracion", [-1, 6])
def test_valoracion_invalida(db, libro, valoracion):

    libro.valoracion = valoracion

    with pytest.raises(IntegrityError) as error:
        db.flush()

    assert error.value.orig.sqlstate == "23514"


# Impedir cantidades de paginas invalidas
@pytest.mark.parametrize("paginas", [-10, 0])
def test_paginas_invalidas(db, libro, paginas):

    libro.paginas = paginas

    with pytest.raises(IntegrityError) as error:
        db.flush()

    assert error.value.orig.sqlstate == "23514"


# PRUEBAS DE BIBLIOTECA

# Agregar un libro a la biblioteca
def test_agregar_libro_biblioteca(db, usuario, libro):

    registro = Biblioteca(
        idUsuario=usuario.idUsuario,
        idLibro=libro.idLibro,
        estado="quiero-leer"
    )

    db.add(registro)
    db.flush()

    resultado = db.get(
        Biblioteca,
        (usuario.idUsuario, libro.idLibro)
    )

    assert resultado is not None
    assert resultado.estado == "quiero-leer"


# Comprobar los estados permitidos
@pytest.mark.parametrize(
    "estado",
    ["quiero-leer", "leyendo", "leido"]
)
def test_estados_validos(db, usuario, libro, estado):

    registro = Biblioteca(
        idUsuario=usuario.idUsuario,
        idLibro=libro.idLibro,
        estado=estado
    )

    db.add(registro)
    db.flush()

    assert registro.estado == estado


# Impedir estados invalidos
def test_estado_invalido(db, usuario, libro):

    registro = Biblioteca(
        idUsuario=usuario.idUsuario,
        idLibro=libro.idLibro,
        estado="desconocido"
    )

    db.add(registro)

    with pytest.raises(IntegrityError) as error:
        db.flush()

    assert error.value.orig.sqlstate == "23514"


# Impedir agregar un libro inexistente
def test_libro_inexistente(db, usuario):

    registro = Biblioteca(
        idUsuario=usuario.idUsuario,
        idLibro=f"inexistente_{uuid.uuid4().hex}",
        estado="quiero-leer"
    )

    db.add(registro)

    with pytest.raises(IntegrityError) as error:
        db.flush()

    assert error.value.orig.sqlstate == "23503"


# Impedir libros duplicados en la biblioteca
def test_biblioteca_duplicada(db, usuario, libro):

    datos = {
        "idUsuario": usuario.idUsuario,
        "idLibro": libro.idLibro,
        "estado": "quiero-leer"
    }

    db.add(Biblioteca(**datos))
    db.flush()

    db.expunge_all()

    db.add(Biblioteca(**datos))

    with pytest.raises(IntegrityError) as error:
        db.flush()

    assert error.value.orig.sqlstate == "23505"


# PRUEBAS DE PREFERENCIAS

# Guardar preferencias literarias
def test_crear_preferencias(db, usuario):

    preferencia = Preferencia(
        idUsuario=usuario.idUsuario,
        generos=["Fantasy", "Romance"],
        idiomas=["English", "Spanish"],
        temas=["Magic", "Adventure"]
    )

    db.add(preferencia)
    db.flush()

    resultado = db.get(
        Preferencia, usuario.idUsuario
    )

    assert resultado is not None
    assert resultado.generos == ["Fantasy", "Romance"]
    assert resultado.idiomas == ["English", "Spanish"]
    assert resultado.temas == ["Magic", "Adventure"]


# Impedir preferencias duplicadas
def test_preferencias_duplicadas(db, usuario):

    idUsuario = usuario.idUsuario

    db.add(Preferencia(idUsuario=idUsuario))
    db.flush()

    db.expunge_all()

    db.add(Preferencia(idUsuario=idUsuario))

    with pytest.raises(IntegrityError) as error:
        db.flush()

    assert error.value.orig.sqlstate == "23505"


# PRUEBAS DE LIBROS FAVORITOS

# Agregar un libro favorito
def test_agregar_favorito(db, usuario, libro):

    favorito = LibroFavorito(
        idUsuario=usuario.idUsuario,
        idLibro=libro.idLibro
    )

    db.add(favorito)
    db.flush()

    resultado = db.get(
        LibroFavorito,
        (usuario.idUsuario, libro.idLibro)
    )

    assert resultado is not None


# Impedir favoritos duplicados
def test_favorito_duplicado(db, usuario, libro):

    datos = {
        "idUsuario": usuario.idUsuario,
        "idLibro": libro.idLibro
    }

    db.add(LibroFavorito(**datos))
    db.flush()

    db.expunge_all()

    db.add(LibroFavorito(**datos))

    with pytest.raises(IntegrityError) as error:
        db.flush()

    assert error.value.orig.sqlstate == "23505"


# PRUEBAS DE ELIMINACION EN CASCADA

# Verificar la eliminacion de registros relacionados
def test_eliminacion_cascada(db, usuario, libro):

    idUsuario = usuario.idUsuario
    idLibro = libro.idLibro

    db.add_all([
        Biblioteca(
            idUsuario=idUsuario,
            idLibro=idLibro,
            estado="leyendo"
        ),
        Preferencia(
            idUsuario=idUsuario
        ),
        LibroFavorito(
            idUsuario=idUsuario,
            idLibro=idLibro
        )
    ])

    db.flush()

    # Eliminar el usuario
    db.delete(usuario)
    db.flush()

    db.expunge_all()

    # Verificar que se eliminaron los registros relacionados
    for modelo in (Biblioteca, Preferencia, LibroFavorito):

        resultado = db.execute(
            select(modelo).where(
                modelo.idUsuario == idUsuario
            )
        ).scalars().all()

        assert resultado == []

    # Verificar que el usuario fue eliminado
    assert db.get(Usuario, idUsuario) is None

    # El libro debe permanecer en el catalogo
    assert db.get(Libro, idLibro) is not None