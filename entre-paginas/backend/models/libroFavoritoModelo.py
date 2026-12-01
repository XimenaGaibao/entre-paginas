import uuid

from sqlalchemy import Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from database.connection import Base


class LibroFavorito(Base):

    __tablename__ = "libros_favoritos"

    idUsuario: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey(
            "usuarios.idUsuario",
            ondelete="CASCADE"
        ),
        primary_key=True
    )

    idLibro: Mapped[str] = mapped_column(
        Text,
        ForeignKey(
            "libros.idLibro",
            ondelete="CASCADE"
        ),
        primary_key=True
    )