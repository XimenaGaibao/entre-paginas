
import { useState } from "react"
import { Search } from "lucide-react"
import libros from "../data/books.json"
import Buscador from "../components/Buscador"
import FiltroGenero from "../components/FiltroGenero"
import LibroCard from "../components/LibroCard"

// Componente que permite explorar y buscar libros del catálogo
const BuscarLibros = () => {

  // Estados para la búsqueda, el género y el orden seleccionado
  const [busqueda, setBusqueda] = useState("")
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos")
  const [orden, setOrden] = useState("titulo-asc")

  // Obtiene los géneros disponibles sin repetirlos
  const generos = ["Todos", ...new Set(libros.map((libro) => libro.genero))]

  // Filtra los libros según el texto y el género seleccionado
  const librosFiltrados = libros.filter((libro) => {

    const texto = busqueda.toLocaleLowerCase("es").trim()

    // Comprueba si coincide el título o el autor
    const busquedaCorrecta =
      libro.titulo.toLocaleLowerCase("es").includes(texto) ||
      libro.autor.toLocaleLowerCase("es").includes(texto)

    // Comprueba si coincide el género
    const generoCorrecto =
      generoSeleccionado === "Todos" ||
      libro.genero === generoSeleccionado

    return busquedaCorrecta && generoCorrecto
  })

  // Crea una copia del arreglo y ordena los resultados
  const librosOrdenados = [...librosFiltrados].sort((a, b) => {

    // Orden alfabético ascendente
    if (orden === "titulo-asc") {
      return a.titulo.localeCompare(b.titulo, "es")
    }

    // Orden alfabético descendente
    if (orden === "titulo-desc") {
      return b.titulo.localeCompare(a.titulo, "es")
    }

    // Libros publicados más recientemente
    if (orden === "recientes") {
      return b.anio_publicacion - a.anio_publicacion
    }

    // Libros publicados hace más tiempo
    if (orden === "antiguos") {
      return a.anio_publicacion - b.anio_publicacion
    }

    return 0
  })

  // Restablece los filtros de búsqueda
  const limpiarFiltros = () => {
    setBusqueda("")
    setGeneroSeleccionado("Todos")
    setOrden("titulo-asc")
  }

  return (
    <>

      <main className="home pb-24 font-mono">

        {/* Presentación de la pantalla */}
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-amber-800">
            Entre historias
          </span>

          <h1 className="mt-3 font-serif text-4xl font-medium text-stone-900 sm:text-5xl">
            Explora el catálogo
          </h1>

          <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
            Siempre hay una nueva historia esperando por ti.
          </p>
        </div>

        {/* Buscador por título o autor */}
        <Buscador
          busqueda={busqueda}
          setBusqueda={setBusqueda}
        />

        {/* Filtro por género literario */}
        <FiltroGenero
          generos={generos}
          generoSeleccionado={generoSeleccionado}
          setGeneroSeleccionado={setGeneroSeleccionado}
        />

        {/* Cantidad de resultados y selector de orden */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <p className="text-xs text-stone-500">
            {librosOrdenados.length} libros encontrados
          </p>

          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            aria-label="Ordenar libros"
            className="cursor-pointer rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-700"
          >
            <option value="titulo-asc">Título: A-Z</option>
            <option value="titulo-desc">Título: Z-A</option>
            <option value="recientes">Más recientes</option>
            <option value="antiguos">Más antiguos</option>
          </select>
        </div>

        {/* Muestra los libros filtrados y ordenados */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {librosOrdenados.map((libro) => (
            <LibroCard
              key={libro.id}
              libro={libro}
            />
          ))}

        </section>

        {/* Mensaje cuando no existen resultados */}
        {librosOrdenados.length === 0 && (
          <div className="mt-8 rounded-xl border border-stone-200 bg-white p-8 text-center">

            <Search
              size={32}
              strokeWidth={1.2}
              className="mx-auto text-stone-400"
            />

            <h2 className="mt-4 font-serif text-2xl text-stone-900">
              No encontramos esa historia
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-stone-500">
              Prueba con otro título, autor o género literario.
            </p>

            <button
              type="button"
              onClick={limpiarFiltros}
              className="mt-5 cursor-pointer rounded-lg bg-amber-800 px-5 py-3 font-mono text-xs text-white hover:bg-amber-900"
            >
              Limpiar filtros
            </button>

          </div>
        )}

      </main>
    </>
  )
}

export default BuscarLibros
