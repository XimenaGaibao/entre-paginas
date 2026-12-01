const API_URL = import.meta.env.VITE_API_URL;

// Realizar peticiones al backend
export async function peticion(endpoint, opciones = {}) {
  const respuesta = await fetch(
    `${API_URL}${endpoint}`,
    opciones
  );

  if (!respuesta.ok) {
    const detalle = await respuesta.json().catch(() => null);

    console.error("Error del backend:", detalle);

    throw new Error(`Error HTTP: ${respuesta.status}`);
  }

  return respuesta.json();
}