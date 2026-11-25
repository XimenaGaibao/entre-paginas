
import libros from "../data/books.json"

// Calcula las estadísticas de lectura del usuario
const calcularEstadisticas = (biblioteca) => {

  // Cantidad total de libros guardados
  const totalLibros = biblioteca.length

  // Cantidad de libros según su estado de lectura
  const pendientes = biblioteca.filter(
    (libro) => libro.estado === "quiero-leer"
  ).length

  const leyendo = biblioteca.filter(
    (libro) => libro.estado === "leyendo"
  ).length

  const leidos = biblioteca.filter(
    (libro) => libro.estado === "leido"
  ).length

  // Calcula el porcentaje de libros terminados
  // Evita dividir entre cero cuando la biblioteca está vacía
  const porcentajeLeidos = totalLibros > 0
    ? Math.round((leidos / totalLibros) * 100)
    : 0

  // Obtiene los registros de los libros terminados
  const librosTerminados = biblioteca.filter(
    (libro) => libro.estado === "leido"
  )

  // Objeto que almacena la cantidad de libros leídos por género
  const conteoGeneros = {}

  librosTerminados.forEach((registro) => {

    // Busca la información del libro en el catálogo
    const libro = libros.find(
      (libro) => libro.id === registro.id
    )

    // Si existe el libro, incrementa el contador de su género
    if (libro) {
      conteoGeneros[libro.genero] =
        (conteoGeneros[libro.genero] || 0) + 1
    }
  })

  // Convierte el objeto de géneros en un arreglo
  const generosLeidos = Object.entries(conteoGeneros)
    .map(([genero, cantidad]) => ({
      genero,
      cantidad
    }))
    .sort((a, b) => b.cantidad - a.cantidad)

  // Obtiene el género con mayor cantidad de libros leídos
  const generoMasLeido = generosLeidos.length > 0
    ? generosLeidos[0].genero
    : "Sin datos"

  // Devuelve todas las estadísticas calculadas
  return {
    totalLibros,
    pendientes,
    leyendo,
    leidos,
    porcentajeLeidos,
    generosLeidos,
    generoMasLeido
  }
}

export default calcularEstadisticas
