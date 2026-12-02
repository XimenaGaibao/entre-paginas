from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from repositories import repositoriesUsuarios
from schemas.usuarios import RegistroUsuario
from security.password import generar_hash


class CorreoExistenteError(Exception):
    pass

# Registrar un nuevo usuario
def registrar_usuario(db: Session, datos: RegistroUsuario):
    
    # Verificar si elcorreo ya está registrado
    usuario_existente = repositoriesUsuarios.obtener_user_correo(db, datos.correo)
    
    if usuario_existente is not None:
        raise CorreoExistenteError("El correo electrónico ya está registrado")
    
    # Generar hash
    contrasena_hash = generar_hash(datos.contrasena)
    
    try:
        
        # Crear user
        usuario = repositoriesUsuarios.crear_usuario(db, datos.nombre, datos.correo, contrasena_hash)
        db.commit()
        return usuario
    except IntegrityError as error:
        db.rollback()
        
        # Controlar registros duplicados simultaneos
        if error.orig.sqlstate == "23505":
            raise CorreoExistenteError("El correo electrónico ya está registrado"
                                       ) from error
            raise
        db.refresh(usuario)
        
        return usuario 