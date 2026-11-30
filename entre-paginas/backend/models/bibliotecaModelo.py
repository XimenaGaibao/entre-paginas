import uuid
from sqlalchemy import (Text, String, ForeignKey, DateTime, CheckConstraint, func)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from database.connection import Base

class Bibilioteca(Base):
    
    __tablename__ = "biblioteca"
    
    __table_args__ = (
        CheckConstraint("estado IN ('quiero-leer', 'leyendo', 'leido')", name="check_estado_lectura"),
    )
    
    
    idUsuario: Mapped[uuid.UUID] =mapped_column(
        UUID(as_uuid=True),
        ForeignKey("usuarios.idUsuario", ondelete="CASCADE"),
        primary_key=True
    )
    
    idLibro: Mapped[str] =mapped_column(
        Text,
        ForeignKey("libros.idLibro", ondelete="CASCADE"),
        primary_key=True
    )
    
    estado: Mapped[str] = mapped_column (
        String(30),
        default="quiero-leer",
        nullable=False
    )
    
    fechaAgregado: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
    
    fechaActualizacion: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
