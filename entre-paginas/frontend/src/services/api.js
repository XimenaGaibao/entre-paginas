const API_URL = import.meta.env.VITE_API_URL;

console.log("URL de la API:", API_URL);

// Realizar peticiones al backend
export async function peticion(endpoint, opciones = {}) {
  const respuesta = await fetch(
    `${API_URL}${endpoint}`,
    opciones
  );

  if (!respuesta.ok) {
    throw new Error(`Error HTTP: ${respuesta.status}`);
  }

  return respuesta.json();
}