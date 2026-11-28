from pydantic import BaseModel, Field

class PreferenciasLiterarias(BaseModel):
    id_favoritos: list[str] = Field(
        min_length=1,
        max_length=3
    )
    
    generos: list[str] = Field(default_factory=list)
    idiomas: list[str]  =Field(default_factory=list)
    temas: list[str] = Field(default_factory=list)
    n: int = Field(default=3, ge=1, le=20)