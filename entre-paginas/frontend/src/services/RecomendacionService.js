import { peticion } from "./api";

// Generar las recomendaciones según las preferencias del usuario
const RecomendacionService = async (preferencias) => {

  // Obtener las preferencias literarias
  const {
    generos = [],
    idiomas = [],
    temas = [],
    libros: librosFavoritos = [],
  } = preferencias;

  // Enviar las preferencias al backend
  const datos = await peticion("/recomendaciones", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      id_favoritos: librosFavoritos,
      generos,
      idiomas,
      temas,
      n: 3,
    }),
  });

  // Retornar las recomendaciones generadas por FastAPI
  return datos.recomendaciones;
};

export default RecomendacionService