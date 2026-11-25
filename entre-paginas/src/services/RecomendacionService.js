import libros from "../data/books.json";

// Generar las recomendaciones segun las pref. del usuario
const RecomendacionService = (preferencias) => {
  // Obtener los generos temas e Id de los libros
  const {
    generos = [],
    temas = [],
    libros: librosFavoritos = [],
  } = preferencias;

  // Busca los libros que el usuario selecciono como favs
  const favoritos = libros.filter((libro) =>
    librosFavoritos.includes(libro.id),
  );

  // Obtiene los temas de los libros fav
  const temasLibrosFavoritos = favoritos.flatMap((libro) => libro.temas);

  // Combina los temas favoritos y elimina los duplicados
  const temasInteres = [...new Set([...temas, ...temasLibrosFavoritos])];

  // Filtra los libros según los géneros seleccionados
  // Excluye los libros que el usuario ya marcó como favoritos
  const sugeridos = libros.filter(
    (libro) =>
      generos.includes(libro.genero) && !librosFavoritos.includes(libro.id),
  );

  // Calcula las coincidencias de cada libro candidato
  const recomendaciones = sugeridos.map((libro) => {
    // Obtiene los temas que coinciden con los intereses del usuario
    const coincidencias = libro.temas.filter((tema) =>
      temasInteres.includes(tema),
    );

    // Asigna un punto por cada tema que coincide
    const puntuacion = coincidencias.length;

    return {
      ...libro,
      puntuacion,
      coincidencias,
    }
  })

  // Descarta los libros que no tienen temas en común
  // Ordena por puntuación y, en caso de empate, por título
  // Devuelve un máximo de tres recomendaciones
  return recomendaciones
    .filter((libro) => libro.puntuacion > 0)
    .sort(
      (a, b) =>
        b.puntuacion - a.puntuacion || a.titulo.localeCompare(b.titulo, "es"),
    )
    .slice(0, 3);
};

export default RecomendacionService;
