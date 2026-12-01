import uuid

from sqlalchemy import String, Text, Boolean, DateTime, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column
from database.connection import Base

class Usuario(Base):
    
    __tablename__ = "usuarios"
    
    idUsuario: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), 
        primary_key=True,
        default=uuid.uuid4
    )
    
    nombre: Mapped[str] = mapped_column(
        String(80),
        nullable=False
    )
    
    correo: Mapped[str] = mapped_column(
    String(150),
    unique=True,
    nullable=False
)
    
    contrasena: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )
    
    fechaRegistro: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
    
    estado: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
        nullable=False
    )