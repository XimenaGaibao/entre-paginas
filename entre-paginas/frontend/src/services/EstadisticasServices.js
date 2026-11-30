// Calcula las estadísticas de lectura del usuario
const calcularEstadisticas = (biblioteca, libros = []) => {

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
  const porcentajeLeidos = totalLibros > 0
    ? Math.round((leidos / totalLibros) * 100)
    : 0

  // Obtiene los registros de los libros terminados
  const librosTerminados = biblioteca.filter(
    (libro) => libro.estado === "leido"
  )

  // Relaciona los identificadores con los datos de los libros
  const librosPorId = new Map(
    libros.map((libro) => [libro.id, libro])
  )

  // Almacena la cantidad de libros leídos por género
  const conteoGeneros = {}

  librosTerminados.forEach((registro) => {

    const libro = librosPorId.get(registro.id)

    // Incrementar el contador del género principal
    if (
      libro &&
      libro.genero &&
      libro.genero !== "Sin clasificar"
    ) {
      conteoGeneros[libro.genero] =
        (conteoGeneros[libro.genero] || 0) + 1
    }

  })

  // Convierte los géneros en un arreglo ordenado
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