from sqlalchemy import select
from sqlalchemy.orm import Session

from models import Usuario

# Crear usuario
def crear_usuario(db: Session, nombre: str, corrreo: str, contrasena: str):
    usuario= Usuario(
        nombre=nombre,
        correo=corrreo,
        contrasena=contrasena)
    db.add(usuario)
    db.flush()
    
    return usuario

# Consultar usuario por correo electrónico
def obtener_user_correo(db: Session, correo: str):
    consulta = select(Usuario).where(Usuario.correo == correo)
    return db.scalar(consulta)


# Consultar usuario por id
def obtener_user_id(db: Session, idUsuario):
    return db.get(Usuario, idUsuario)

