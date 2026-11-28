import { useState, useEffect } from "react"
import { Search, ChevronLeft, ChevronRight } from "lucide-react"

import Buscador from "../components/Buscador"
import FiltroGenero from "../components/FiltroGenero"
import LibroCard from "../components/LibroCard"

import {
  obtenerLibros,
  obtenerGeneros,
  obtenerIdiomas
} from "../services/libros"

// Componente que permite explorar y buscar libros del catálogo
const BuscarLibros = () => {

  // Estados para la búsqueda y los filtros
  const [busqueda, setBusqueda] = useState("")
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos")
  const [idiomaSeleccionado, setIdiomaSeleccionado] = useState("")
  const [orden, setOrden] = useState("titulo-asc")

  // Estados para almacenar los datos de la API
  const [librosOrdenados, setLibrosOrdenados] = useState([])
  const [generos, setGeneros] = useState(["Todos"])
  const [idiomas, setIdiomas] = useState([])

  // Estados de paginación
  const [pagina, setPagina] = useState(1)
  const [totalLibros, setTotalLibros] = useState(0)
  const [totalPaginas, setTotalPaginas] = useState(0)

  const limite = 24

  // Estados de carga y error
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")

  // Cargar los géneros e idiomas disponibles
  useEffect(() => {

    let activo = true

    Promise.all([
      obtenerGeneros(),
      obtenerIdiomas()
    ])
      .then(([datosGeneros, datosIdiomas]) => {
        if (activo) {
          setGeneros(["Todos", ...datosGeneros])
          setIdiomas(datosIdiomas)
        }
      })
      .catch((error) => {
        console.error("Error al cargar los filtros:", error)
      })

    return () => {
      activo = false
    }

  }, [])

  // Consultar el catálogo cuando cambien los filtros
  useEffect(() => {

    let activo = true

    const cargarLibros = async () => {

      setCargando(true)
      setError("")

      try {

        const genero =
          generoSeleccionado === "Todos"
            ? ""
            : generoSeleccionado

        const datos = await obtenerLibros(
          pagina,
          limite,
          genero,
          idiomaSeleccionado,
          busqueda.trim(),
          orden
        )

        if (activo) {
          setLibrosOrdenados(datos.libros)
          setTotalLibros(datos.total)
          setTotalPaginas(datos.total_paginas)
        }

      } catch (error) {

        if (activo) {
          setError("No fue posible cargar los libros.")
          console.error(error)
        }

      } finally {

        if (activo) {
          setCargando(false)
        }

      }
    }

    // Evitar realizar una petición por cada letra escrita
    const temporizador = setTimeout(cargarLibros, 350)

    return () => {
      activo = false
      clearTimeout(temporizador)
    }

  }, [
    busqueda,
    generoSeleccionado,
    idiomaSeleccionado,
    orden,
    pagina,
    limite
  ])

  // Cambiar la búsqueda y regresar a la primera página
  const cambiarBusqueda = (texto) => {
    setBusqueda(texto)
    setPagina(1)
  }

  // Cambiar el género y regresar a la primera página
  const cambiarGenero = (genero) => {
    setGeneroSeleccionado(genero)
    setPagina(1)
  }

  // Cambiar el idioma
  const cambiarIdioma = (idioma) => {
    setIdiomaSeleccionado(idioma)
    setPagina(1)
  }

  // Cambiar el orden
  const cambiarOrden = (nuevoOrden) => {
    setOrden(nuevoOrden)
    setPagina(1)
  }

  // Restablecer los filtros de búsqueda
  const limpiarFiltros = () => {
    setBusqueda("")
    setGeneroSeleccionado("Todos")
    setIdiomaSeleccionado("")
    setOrden("titulo-asc")
    setPagina(1)
  }

  // Cambiar la página actual
  const cambiarPagina = (nuevaPagina) => {

    if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
      setPagina(nuevaPagina)

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      })
    }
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
          setBusqueda={cambiarBusqueda}
        />

        {/* Filtro por género literario */}
        <FiltroGenero
          generos={generos}
          generoSeleccionado={generoSeleccionado}
          setGeneroSeleccionado={cambiarGenero}
        />

        {/* Cantidad de resultados y filtros adicionales */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <p className="text-xs text-stone-500">
            {cargando
              ? "Buscando libros..."
              : error
                ? "Resultados no disponibles"
                : `${totalLibros.toLocaleString("es-CO")} libros encontrados`}
          </p>

          <div className="flex flex-wrap gap-2">

            {/* Filtro por idioma */}
            <select
              value={idiomaSeleccionado}
              onChange={(e) => cambiarIdioma(e.target.value)}
              aria-label="Filtrar por idioma"
              className="cursor-pointer rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-700"
            >

              <option value="">Todos los idiomas</option>

              {idiomas.map((idioma) => (
                <option key={idioma} value={idioma}>
                  {idioma}
                </option>
              ))}

            </select>

            {/* Selector de ordenamiento */}
            <select
              value={orden}
              onChange={(e) => cambiarOrden(e.target.value)}
              aria-label="Ordenar libros"
              className="cursor-pointer rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-700"
            >

              <option value="titulo-asc">Título: A-Z</option>
              <option value="titulo-desc">Título: Z-A</option>
              <option value="recientes">Más recientes</option>
              <option value="antiguos">Más antiguos</option>
              <option value="valoracion">Mejor valorados</option>
              <option value="popularidad">Más populares</option>

            </select>

          </div>
        </div>

        {/* Estado de carga */}
        {cargando && (
          <p className="mt-8 text-center text-sm text-stone-500">
            Cargando libros...
          </p>
        )}

        {/* Mensaje de error */}
        {!cargando && error && (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-6 text-center">

            <p className="text-sm text-red-700">
              {error}
            </p>

          </div>
        )}

        {/* Resultados del catálogo */}
        {!cargando && !error && (
          <>

            {/* Muestra los libros filtrados y ordenados */}
            <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">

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
                  Prueba con otro título, autor, género o idioma.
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

            {/* Paginación del catálogo */}
            {totalPaginas > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

                <button
                  type="button"
                  disabled={pagina === 1}
                  onClick={() => cambiarPagina(pagina - 1)}
                  className="flex cursor-pointer items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-700 hover:border-amber-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Anterior
                </button>

                <span className="text-xs text-stone-600">
                  Página {pagina.toLocaleString("es-CO")} de{" "}
                  {totalPaginas.toLocaleString("es-CO")}
                </span>

                <button
                  type="button"
                  disabled={pagina >= totalPaginas}
                  onClick={() => cambiarPagina(pagina + 1)}
                  className="flex cursor-pointer items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-700 hover:border-amber-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Siguiente
                  <ChevronRight size={16} />
                </button>

              </div>
            )}

          </>
        )}

      </main>
    </>
  )
}

export default BuscarLibros