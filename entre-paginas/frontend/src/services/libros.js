import { peticion } from "./api";

// Obtener el catálogo de libros
export function obtenerLibros(
  pagina = 1,
  limite = 20,
  genero = "",
  idioma = "",
  texto = "",
  orden = ""
) {
  const parametros = new URLSearchParams({
    pagina,
    limite
  });

  if (genero) parametros.set("genero", genero);
  if (idioma) parametros.set("idioma", idioma);
  if (texto) parametros.set("texto", texto);
  if (orden) parametros.set("orden", orden);

  return peticion(`/libros?${parametros}`);
}

// Obtener libros populares
export function obtenerLibrosPopulares(limite = 10) {
  return peticion(`/libros/populares?limite=${limite}`);
}

// Buscar libros por título, género o autor
export function buscarLibros(texto, limite = 20, genero = "") {
  const parametros = new URLSearchParams({
    texto,
    limite
  });

  if (genero) parametros.set("genero", genero);

  return peticion(`/libros/buscar?${parametros}`);
}

// Obtener los detalles de un libro
export function obtenerLibroPorId(id) {
  return peticion(`/libros/${encodeURIComponent(id)}`);
}

// Obtener los géneros literarios
export function obtenerGeneros() {
  return peticion("/libros/generos");
}

// Obtener los idiomas disponibles
export function obtenerIdiomas() {
  return peticion("/libros/idiomas");
}