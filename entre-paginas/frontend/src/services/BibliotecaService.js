// Clave utilizada para almacenar en LocalStorage
const KEY_BIBLIOTECA = "bibliotecaPersonal"

//Recuperar los datos almacenados en el nav
export const obtenerBiblioteca = () => {
    try {
        const biblioteca = localStorage.getItem(KEY_BIBLIOTECA)
        return biblioteca ? JSON.parse(biblioteca) : []
        
    } catch {
        return []  
    }
}

// Guardar la biblioteca actualizada
const guardarBiblioteca = (biblioteca) => {
    localStorage.setItem(KEY_BIBLIOTECA, JSON.stringify(biblioteca))
}

// Agrega un libro a la biblioteca personal
export const agregarLibro = (id) => {

  const biblioteca = obtenerBiblioteca();

  // Comprueba que el libro no este guardado previamente
  const existe = biblioteca.some((libro) => libro.id === id);

  if (existe) {
    return biblioteca
  }

  // Crea el registro del libro con su estado inicial
  const nuevoLibro = {
    id: id,
    estado: "quiero-leer",
    fechaAgregado: new Date().toISOString()
  }

  // Agrega el libro sin eliminar los anteriores
  const nuevaBiblioteca = [...biblioteca, nuevoLibro];

  guardarBiblioteca(nuevaBiblioteca);

  return nuevaBiblioteca;
}

// Actualiza el estado de lectura de un libro
export const actualizarEstado = (id, estado) => {

  const biblioteca = obtenerBiblioteca();

  // Comprueba que el estado sea válido
  const estadosValidos = ["quiero-leer", "leyendo", "leido"];

  if (!estadosValidos.includes(estado)) {
    return biblioteca;
  }

  // Recorre la biblioteca y modifica únicamente el libro correspondiente
  const nuevaBiblioteca = biblioteca.map((libro) =>
    libro.id === id
      ? { ...libro, estado: estado }
      : libro
  )

  guardarBiblioteca(nuevaBiblioteca)

  return nuevaBiblioteca
}

// Elimina un libro de la biblioteca
export const eliminarLibro = (id) => {

  const biblioteca = obtenerBiblioteca()

  // Conserva todos los libros excepto el que se desea eliminar
  const nuevaBiblioteca = biblioteca.filter((libro) => libro.id !== id)

  guardarBiblioteca(nuevaBiblioteca)

  return nuevaBiblioteca
}

// Comprueba si un libro está guardado en la biblioteca
export const libroGuardado = (id) => {

  const biblioteca = obtenerBiblioteca();

  return biblioteca.some((libro) => libro.id === id)
}
