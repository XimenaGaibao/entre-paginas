import uuid

from sqlalchemy import Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from database.connection import Base


class LibroFavorito(Base):

    __tablename__ = "libros_favoritos"

    id_usuario: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey(
            "usuarios.id_usuario",
            ondelete="CASCADE"
        ),
        primary_key=True
    )

    id_libro: Mapped[str] = mapped_column(
        Text,
        ForeignKey(
            "libros.id_libro",
            ondelete="CASCADE"
        ),
        primary_key=True
    )