import uuid

from sqlalchemy import Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, ARRAY
from sqlalchemy.orm import Mapped, mapped_column

from database.connection import Base


class Preferencia(Base):

    __tablename__ = "preferencias"

    # Cada usuario puede tener un registro de preferencias
    id_usuario: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey(
            "usuarios.id_usuario",
            ondelete="CASCADE"
        ),
        primary_key=True
    )

    generos: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list,
        nullable=False
    )

    idiomas: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list,
        nullable=False
    )

    temas: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list,
        nullable=False
    )