import LibroCard from "../components/LibroCard";
import Buscador from "../components/Buscador";
import FiltroGenero from "../components/FiltroGenero";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  obtenerLibros,
  obtenerLibrosPopulares,
  obtenerGeneros,
  buscarLibros
} from "../services/libros";

function Home() {
  // Estados de búsqueda y género seleccionado
  const [busqueda, setBusqueda] = useState("");
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");

  // Estados para almacenar los datos de la API
  const [librosFiltrados, setLibrosFiltrados] = useState([]);
  const [generos, setGeneros] = useState(["Todos"]);

  // Estados de carga y errores
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Cargar los géneros al ingresar a la página
  useEffect(() => {
    obtenerGeneros()
      .then((datos) => {
        setGeneros(["Todos", ...datos]);
      })
      .catch((error) => {
        console.error("Error al cargar géneros:", error);
      });
  }, []);

  // Consultar los libros cuando cambie la búsqueda o el género
  // Consultar los libros cuando cambie la búsqueda o el género
useEffect(() => {
  let activo = true;

  const cargarLibros = async () => {
    setCargando(true);
    setError("");

    try {
      const texto = busqueda.trim();

      const genero =
        generoSeleccionado === "Todos"
          ? ""
          : generoSeleccionado;

      let resultados;

      // Buscar por título o autor
      if (texto) {
        resultados = await buscarLibros(texto, 24, genero);
      }

      // Filtrar por género
      else if (genero) {
        const datos = await obtenerLibros(1, 24, genero);
        resultados = datos.libros;
      }

      // Mostrar libros populares inicialmente
      else {
        resultados = await obtenerLibrosPopulares(24);
      }

      if (activo) {
        setLibrosFiltrados(resultados);
      }

    } catch (error) {
      if (activo) {
        setError("No fue posible cargar los libros.");
        console.error(error);
      }

    } finally {
      if (activo) {
        setCargando(false);
      }
    }
  };

  // Esperar antes de realizar la búsqueda
  const temporizador = setTimeout(cargarLibros, 350);

  // Limpiar el efecto cuando cambien los filtros
  return () => {
    activo = false;
    clearTimeout(temporizador);
  };

}, [busqueda, generoSeleccionado]);


  return (
    <div className="font-mono">
      <main className="home pb-24 md:pb-8">

        {/* Presentación de la página principal */}
        <div className="mb-6">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-amber-800">
            Explora
          </span>

          <h1 className="mt-3 font-serif text-4xl font-medium leading-tight tracking-tight text-stone-900 sm:text-5xl">
            Descubre tu próxima lectura
          </h1>

          <p className="mt-3 font-mono text-xs leading-relaxed text-stone-600 sm:text-sm">
            Encuentra historias que conecten con tus gustos literarios
          </p>
        </div>

        {/* Acceso a las recomendaciones personalizadas */}
        <section className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-6">
          <span className="font-mono text-[10px] uppercase tracking-widest text-amber-800">
            Selección personal
          </span>

          <h2 className="mt-3 font-serif text-3xl font-medium text-stone-900">
            Libros para ti
          </h2>

          <p className="mt-2 font-mono text-xs leading-relaxed text-stone-600">
            Descubre nuevas lecturas según tus gustos y libros favoritos.
          </p>

          <Link
            to="/recomendaciones"
            className="mt-5 inline-block rounded-lg bg-amber-800 px-4 py-3 font-mono text-xs text-white no-underline transition-colors hover:bg-amber-900"
          >
            Explorar recomendaciones
          </Link>
        </section>

        {/* Buscador */}
        <Buscador
          busqueda={busqueda}
          setBusqueda={setBusqueda}
        />

        {/* Filtro de géneros */}
        <FiltroGenero
          generos={generos}
          generoSeleccionado={generoSeleccionado}
          setGeneroSeleccionado={setGeneroSeleccionado}
        />

        {/* Mensaje de carga */}
        {cargando && (
          <p className="mt-6 text-center font-mono text-sm text-stone-500">
            Cargando libros...
          </p>
        )}

        {/* Mensaje de error */}
        {!cargando && error && (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-mono text-sm text-red-700">
              {error}
            </p>
          </div>
        )}

        {/* Resultados del catálogo */}
        {!cargando && !error && (
          <>
            <p className="mb-4 font-mono text-xs text-stone-500">
              {librosFiltrados.length} libros mostrados
            </p>

            {/* Título de la sección inicial */}
            {!busqueda.trim() && generoSeleccionado === "Todos" && (
              <h2 className="mt-6 font-serif text-3xl font-medium text-stone-900">
                Lecturas populares
              </h2>
            )}

            {/* Tarjetas de libros */}
            <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
              {librosFiltrados.map((libro) => (
                <LibroCard key={libro.id} libro={libro} />
              ))}
            </section>

            {/* Mensaje cuando no existen resultados */}
            {librosFiltrados.length === 0 && (
              <div className="mt-8 rounded-xl border border-stone-200 bg-white p-6 text-center">
                <p className="font-mono text-sm leading-relaxed text-stone-600">
                  No se encontraron libros en la búsqueda
                </p>

                <button
                  type="button"
                  className="mt-3 cursor-pointer font-mono text-xs font-medium text-amber-800 underline underline-offset-4"
                  onClick={() => {
                    setBusqueda("");
                    setGeneroSeleccionado("Todos");
                  }}
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Home