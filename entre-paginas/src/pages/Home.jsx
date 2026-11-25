import libros from "../data/books.json";
import LibroCard from "../components/LibroCard";
import Header from "../components/Header";
import Buscador from "../components/Buscador";
import FiltroGenero from "../components/FiltroGenero";
import { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  // Estados que guardan el texto de búsqueda y el género seleccionado
  const [busqueda, setBusqueda] = useState("");
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");

  // Obtiene los géneros del catálogo sin repetirlos mediante Set
  const generos = ["Todos", ...new Set(libros.map((libro) => libro.genero))];

  // Filtra los libros según la búsqueda y el género seleccionado
  const librosFiltrados = libros.filter((libro) => {
    // Convierte el texto a minúsculas y elimina espacios sobrantes
    const texto = busqueda.toLocaleLowerCase("es").trim();

    // Comprueba si el título o el autor contiene el texto buscado
    const busquedaCorrecta =
      libro.titulo.toLocaleLowerCase("es").includes(texto) ||
      libro.autor.toLocaleLowerCase("es").includes(texto);

    // Comprueba si el libro pertenece al género seleccionado
    // Si se selecciona "Todos", acepta cualquier género
    const generoCorrecto =
      generoSeleccionado === "Todos" || libro.genero === generoSeleccionado;

    // El libro debe cumplir ambas condiciones para aparecer
    return busquedaCorrecta && generoCorrecto;
  });

  return (
    <div className="font-mono">
      <Header />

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
            Descubre nuevas lecturas segun tus gustos y libros favoritos.
          </p>

          {/* Navega hacia la pantalla de recomendaciones */}
          <Link
            to="/recomendaciones"
            className="mt-5 inline-block rounded-lg bg-amber-800 px-4 py-3 font-mono text-xs text-white no-underline transition-colors hover:bg-amber-900"
          >
            Explorar recomendaciones
          </Link>
        </section>

        {/* Envía el estado de búsqueda y su función de actualización al buscador */}
        <Buscador busqueda={busqueda} setBusqueda={setBusqueda} />

        {/* Envía los géneros disponibles y el estado seleccionado mediante props */}
        <FiltroGenero
          generos={generos}
          generoSeleccionado={generoSeleccionado}
          setGeneroSeleccionado={setGeneroSeleccionado}
        />

        {/* Muestra la cantidad de libros que cumplen los filtros */}
        <p className="mb-4 font-mono text-xs text-stone-500">
          {librosFiltrados.length} libros encontrados
        </p>

        {/* Recorre los libros filtrados y muestra una tarjeta por cada uno */}
        <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {librosFiltrados.map((libro) => (
            <LibroCard key={libro.id} libro={libro} />
          ))}
        </section>

        {/* Muestra un mensaje cuando ningún libro cumple los filtros */}
        {librosFiltrados.length === 0 && (
          <div className="mt-8 rounded-xl border border-stone-200 bg-white p-6 text-center">
            <p className="font-mono text-sm leading-relaxed text-stone-600">
              No se encontraron libros en la búsqueda
            </p>

            {/* Restablece los estados para mostrar nuevamente todos los libros */}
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
      </main>
    </div>
  );
}

export default Home;
