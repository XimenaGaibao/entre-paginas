from dbm import error
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.routeBooks import router as routeBooks
from routes.routeRecomendation import router as routeRecomendation
from routes import routeUsuarios
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from fastapi import Request

app = FastAPI(
    title= "Entre Páginas API",
    description="API para el sistema de recomendaciones literarias",
    version="1.0"
)

# No expone datos sensibles en errores de validacion
@app.exception_handler(RequestValidationError)
async def manejar_error_validacion(request: Request, exc: RequestValidationError):
    
    errores = [
        {
            "loc": detalle["loc"],
            "msg": detalle["msg"],
            "type": detalle["type"]
        }
        for detalle in exc.errors()
    ]
    
    return JSONResponse(status_code = 422, content = {"detail": errores})
    
    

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
app.include_router(routeUsuarios.router)
    
    
#Verificar el estado de la API
@app.get("/status")
def status():
    return{
        "status": "conectado"
    }
    
    