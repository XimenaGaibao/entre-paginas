"""Agregar restriccion unica al correo

Revision ID: b32e1c40c82c
Revises: 6e4b80372b2d
Create Date: 2026-11-30 19:07:42.207395

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b32e1c40c82c'
down_revision: Union[str, Sequence[str], None] = '6e4b80372b2d'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    op.create_unique_constraint(
        'uq_usuarios_correo',
        'usuarios',
        ['correo']
    )


def downgrade():
    op.drop_constraint(
        'uq_usuarios_correo',
        'usuarios',
        type_='unique'
    )