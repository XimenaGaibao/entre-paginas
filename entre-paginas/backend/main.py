from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.routeBooks import router as routeBooks
from routes.routeRecomendation import router as routeRecomendation


app = FastAPI(
    title= "Entre Páginas API",
    description="API para el sistema de recomendaciones literarias",
    version="1.0"
)


# Se conecta con el frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)
# Registrar rutas del catalogo
app.include_router(routeBooks)
#Endpoint principal
@app.get("/")
def inicio():
    return{
        "mensaje": "Bienvenido a Entre Páginas"
    }
    
app.include_router(routeBooks)
app.include_router(routeRecomendation)
    
    
#Verificar el estado de la API
@app.get("/status")
def status():
    return{
        "status": "conectado"
    }