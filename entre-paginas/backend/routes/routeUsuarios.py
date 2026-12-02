from fastapi import (
    APIRouter,
    HTTPException,
    Depends,
    status
)

from sqlalchemy.orm import Session

from database.connection import get_db
from schemas.usuarios import RegistroUsuario, RespuestaUsuario
from services import usuariosService


router = APIRouter(
    prefix="/usuarios",
    tags=["Usuarios"]
)


# Registrar un usuario
@router.post(
    "/registro",
    response_model=RespuestaUsuario,
    status_code=status.HTTP_201_CREATED
)
def registrar_usuario(
    datos: RegistroUsuario,
    db: Session = Depends(get_db)
):

    try:

        return usuariosService.registrar_usuario(
            db, datos
        )

    except usuariosService.CorreoExistenteError as error:

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(error)
        )