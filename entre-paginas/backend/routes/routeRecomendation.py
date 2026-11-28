from fastapi import APIRouter, HTTPException

from schemas.recomendaciones import PreferenciasLiterarias
from services import recommenderService

router = APIRouter(
    prefix="/recomendaciones",
    tags=["Recomendaciones"]
)

@router.post("")
def generar_recomendaciones(
    preferencias: PreferenciasLiterarias
):
    try:
        resultados = recommenderService.recomendar_libros(
            id_favoritos=preferencias.id_favoritos,
            generos=preferencias.generos,
            idiomas=preferencias.idiomas,
            temas=preferencias.temas,
            n=preferencias.n
        )
        return{
            "total": len(resultados),
            "recomendaciones": resultados
        }
        
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))


