from logging.config import fileConfig
from alembic import context

from database.connection import Base, engine

# Importar los modelos para registrarlos
import models

# Configuracion de Alembic
config = context.config

# Configurar los registros de actividad
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Obtener la estructura de los modelos ORM
target_metadata = Base.metadata


# Ejecutar migraciones sin conectarse a la base de datos
def run_migrations_offline():

    context.configure(
        url=engine.url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"}
    )

    with context.begin_transaction():
        context.run_migrations()


# Ejecutar migraciones directamente en PostgreSQL
def run_migrations_online():

    with engine.connect() as connection:

        context.configure(
            connection=connection,
            target_metadata=target_metadata
        )

        with context.begin_transaction():
            context.run_migrations()


# Determinar el modo de ejecucion
if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()