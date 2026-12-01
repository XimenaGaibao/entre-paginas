
import json
import joblib
import pandas as pd

from pathlib import Path
from functools import lru_cache
from scipy.sparse import load_npz
from sklearn.metrics.pairwise import cosine_similarity

from database.connection import SessionLocal
from repositories import repositoriesBooks


# Ubicacion de los archivos
RUTA_BASE = Path(__file__).resolve().parent.parent
RUTA_DOCS = RUTA_BASE / "docs"


# Cargar vectorizador
vectorizador = joblib.load(
    RUTA_DOCS / "vectorizador_tfidf.joblib"
)

# Cargar matriz TF-IDF
matriz = load_npz(
    RUTA_DOCS / "matriz_tfidf.npz"
)

# Cargar identificadores
with open(
    RUTA_DOCS / "ids_modelo.json",
    encoding="utf-8"
) as archivo:
    ids_modelo = json.load(archivo)


# Verificar la correspondencia de los archivos del modelo
if len(ids_modelo) != matriz.shape[0]:
    raise ValueError(
        "La cantidad de libros no coincide con la matriz"
    )

if matriz.shape[1] != len(
    vectorizador.get_feature_names_out()
):
    raise ValueError(
        "El vocabulario no coincide con la matriz"
    )


# Cargar los datos del modelo desde PostgreSQL
@lru_cache(maxsize=1)
def cargar_data_modelo():

    # Obtener los identificadores en el orden original
    ids = [libro["id"] for libro in ids_modelo]

    # Verificar que no existan ids duplicados
    if len(ids) != len(set(ids)):
        raise ValueError("Hay ids duplicados en el modelo")

    # Consultar los libros en PostgreSQL
    with SessionLocal() as db:
        libros = repositoriesBooks.obtener_libros_bd(db)

    # Relacionar los libros con su identificador
    libros_por_id = {
        libro["id"]: libro
        for libro in libros
    }

    # Verificar que todos los libros del modelo existan
    faltantes = [
        id_libro for id_libro in ids
        if id_libro not in libros_por_id
    ]

    if faltantes:
        raise RuntimeError(
            f"Faltan {len(faltantes)} libros del modelo en PostgreSQL"
        )

    # Reconstruir el dataset en el orden de la matriz
    data_modelo = pd.DataFrame([
        libros_por_id[id_libro]
        for id_libro in ids
    ])

    # Relacionar cada id con la posicion del vector
    indices_libros = pd.Series(
        data_modelo.index,
        index=data_modelo["id"]
    )

    return data_modelo, indices_libros


# Generar recomendaciones personalizadas
def recomendar_libros(
    id_favoritos,
    generos=None,
    idiomas=None,
    temas=None,
    n=3
):

    # Obtener los datos del modelo
    data_modelo, indices_libros = cargar_data_modelo()

    # Eliminar ids repetidos
    id_favoritos = list(dict.fromkeys(id_favoritos))

    if not 1 <= len(id_favoritos) <= 3:
        raise ValueError(
            "Seleccione de 1 a 3 libros como favoritos"
        )

    if n < 1:
        raise ValueError("n debe ser positivo.")

    # Verificar que los libros existan en el recomendador
    desconocidos = [
        id_libro for id_libro in id_favoritos
        if id_libro not in indices_libros.index
    ]

    if desconocidos:
        raise ValueError(
            f"Libros sin contenido en el recomendador: {desconocidos}"
        )

    # Obtener las posiciones de los libros favoritos
    posiciones = indices_libros.loc[id_favoritos].tolist()

    # Calcular la similitud promedio con los favoritos
    similitudes = cosine_similarity(
        matriz[posiciones],
        matriz
    ).mean(axis=0)

    # Incorporar los temas de interes
    if temas:

        consulta = vectorizador.transform(
            [" ".join(temas)]
        )

        if consulta.nnz > 0:

            similitud_temas = cosine_similarity(
                consulta,
                matriz
            ).ravel()

            similitudes = (
                0.8 * similitudes +
                0.2 * similitud_temas
            )

    # Excluir los libros favoritos
    excluir_favs = ~data_modelo["id"].isin(id_favoritos)

    # Filtrar por generos
    if generos:

        excluir_favs &= data_modelo["generos"].apply(
            lambda etiquetas: bool(
                set(etiquetas).intersection(generos)
            )
        )

    # Filtrar por idiomas
    if idiomas:

        excluir_favs &= data_modelo["idioma"].isin(idiomas)

    # Seleccionar candidatos
    candidatos = data_modelo.loc[excluir_favs, [
        "id",
        "titulo",
        "autor",
        "genero",
        "generos",
        "idioma",
        "valoracion",
        "portada"
    ]].copy()

    candidatos["similitud"] = similitudes[
        excluir_favs.to_numpy()
    ]

    # Obtener los generos de los libros favoritos
    etiquetas_favs = set(
        data_modelo.loc[posiciones, "generos"]
        .explode()
        .dropna()
    )

    # Identificar las etiquetas que comparten
    candidatos["coincidencias"] = candidatos["generos"].apply(
        lambda etiquetas: sorted(
            set(etiquetas) & etiquetas_favs
        )
    )

    # Ordenar y seleccionar las mejores recomendaciones
    resultado = candidatos[
        candidatos["similitud"] > 0
    ].sort_values(
        ["similitud", "titulo", "id"],
        ascending=[False, True, True]
    ).head(n).reset_index(drop=True)

    # Convertir nulos a None
    resultado = resultado.astype(object).where(
        pd.notnull(resultado), None
    )

    # Convertir el DataFrame en diccionario
    return resultado.to_dict(orient="records")
