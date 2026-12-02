from datetime import datetime
from uuid import UUID

from pydantic import (BaseModel, EmailStr, Field, ConfigDict, field_validator
)


# Datos para registrar un usuario
class RegistroUsuario(BaseModel):

    nombre: str = Field(min_length=2, max_length=80)
    correo: EmailStr = Field(max_length=150)
    contrasena: str = Field(min_length=15, max_length=128)

    @field_validator("nombre", mode="before")
    @classmethod
    def validar_nombre(cls, nombre):

        if isinstance(nombre, str):
            return nombre.strip()

        return nombre

    @field_validator("correo", mode="before")
    @classmethod
    def normalizar_correo(cls, correo):

        if isinstance(correo, str):
            return correo.strip().lower()

        return correo


# Datos que devuelve la API
class RespuestaUsuario(BaseModel):

    idUsuario: UUID
    nombre: str
    correo: EmailStr
    fechaRegistro: datetime
    estado: bool

    model_config = ConfigDict(from_attributes=True)