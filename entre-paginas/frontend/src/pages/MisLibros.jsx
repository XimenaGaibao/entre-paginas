import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Trash2, BookOpen } from "lucide-react";

import {
  obtenerBiblioteca,
  obtenerBibliotecaCompleta,
  actualizarEstado,
  eliminarLibro,
} from "../services/BibliotecaService";

// Componente para mostrar la portada del libro
const PortadaLibro = ({ libro }) => {
  const [errorPortada, setErrorPortada] = useState(null);

  return (
    <div className="flex h-28 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md bg-stone-100">
      {libro.portada && errorPortada !== libro.portada ? (
        <img
          src={libro.portada}
          alt={`Portada de ${libro.titulo}`}
          className="h-full w-full object-contain"
          loading="lazy"
          onError={() => setErrorPortada(libro.portada)}
        />
      ) : (
        <BookOpen size={24} strokeWidth={1.2} className="text-stone-400" />
      )}
    </div>
  );
};

// Componente que muestra la biblioteca personal del usuario
const MisLibros = () => {
  // Recupera los libros guardados en localStorage
  const [biblioteca, setBiblioteca] = useState(() => obtenerBiblioteca());

  // Info de los libros obtenida desde la API
  const [librosCatalogo, setLibrosCatalogo] = useState([]);

  // Estados de carga y errores
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [fallos, setFallos] = useState(0);

  // Guarda el filtro de lectura seleccionado
  const [filtro, setFiltro] = useState("todos");

  // Define los filtros disponibles
  const filtros = [
    { nombre: "Todos", valor: "todos" },
    { nombre: "Quiero leer", valor: "quiero-leer" },
    { nombre: "Leyendo", valor: "leyendo" },
    { nombre: "Leídos", valor: "leido" },
  ];

  // Combina los registros de la biblioteca con los datos del catálogo
  const librosBiblioteca = biblioteca
    .map((registro) => {
      const libro = librosCatalogo.find((libro) => libro.id === registro.id);

      // Si el libro existe, combina su información con el estado de lectura
      return libro ? { ...libro, ...registro } : null;
    })
    .filter((libro) => libro !== null);

  // Filtra los libros según su estado de lectura
  const librosFiltrados = librosBiblioteca.filter(
    (libro) => filtro === "todos" || libro.estado === filtro,
  );

  // Actualiza el estado de lectura y la interfaz
  const cambiarEstado = (id, estado) => {
    const nuevaBiblioteca = actualizarEstado(id, estado);
    setBiblioteca(nuevaBiblioteca);
  };

  // Elimina un libro y actualiza la interfaz
  const quitarLibro = (id) => {
    const nuevaBiblioteca = eliminarLibro(id);
    setBiblioteca(nuevaBiblioteca);
  };

  // Cargar la información de los libros al ingresar a la biblioteca
  useEffect(() => {
    let activo = true;

    obtenerBibliotecaCompleta()
      .then((datos) => {
        if (activo) {
          setLibrosCatalogo(datos.libros);
          setFallos(datos.fallos);
        }
      })
      .catch((error) => {
        if (activo) {
          setError("No fue posible cargar la biblioteca.");
          console.error(error);
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  return (
    <>
      <main className="home pb-24 font-mono">
        {/* Presentación de la biblioteca */}
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-amber-800">
            Tu espacio literario
          </span>

          <h1 className="mt-3 font-serif text-4xl font-medium text-stone-900 sm:text-5xl">
            Mi biblioteca
          </h1>

          <p className="mt-3 text-xs leading-relaxed text-stone-600">
            Cada libro es una nueva historia por descubrir
          </p>
        </div>

        {/* Resumen de los estados de lectura */}
        <section className="mb-8 grid grid-cols-3 gap-3">
          {filtros.slice(1).map((estado) => (
            <div
              key={estado.valor}
              className="rounded-xl border border-stone-200 bg-white p-3 text-center"
            >
              <p className="font-serif text-3xl text-amber-800">
                {
                  biblioteca.filter((libro) => libro.estado === estado.valor)
                    .length
                }
              </p>

              <p className="mt-2 text-[10px] text-stone-600">{estado.nombre}</p>
            </div>
          ))}
        </section>

        {/* Filtros por estado de lectura */}
        <div className="mb-6 flex flex-wrap gap-2">
          {filtros.map((opcion) => (
            <button
              key={opcion.valor}
              type="button"
              onClick={() => setFiltro(opcion.valor)}
              aria-pressed={filtro === opcion.valor}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors ${
                filtro === opcion.valor
                  ? "border-amber-800 bg-amber-800 text-white"
                  : "border-stone-300 bg-white text-stone-700"
              }`}
            >
              {opcion.nombre}
            </button>
          ))}
        </div>

        {/* Estado de carga */}
        {cargando && (
          <p className="mt-8 text-center text-xs text-stone-500">
            Cargando tu biblioteca...
          </p>
        )}

        {/* Mensaje de error */}
        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-center text-xs text-red-700">
            {error}
          </p>
        )}

        {/* Libros cuya información no pudo recuperarse */}
        {!cargando && !error && fallos > 0 && (
          <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
            No fue posible recuperar la información de {fallos} libro(s). Tus
            registros de lectura siguen guardados.
          </p>
        )}

        {/* Cantidad de libros encontrados */}
        <p className="mb-4 text-xs text-stone-500">
          {librosFiltrados.length} libros
        </p>

        {/* Lista de libros guardados */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {librosFiltrados.map((libro) => (
            <article
              key={libro.id}
              className="flex gap-4 rounded-xl border border-stone-200 bg-white p-4"
            >
              {/* Portada del libro */}
              <PortadaLibro libro={libro} />

              {/* Información del libro */}
              <div className="min-w-0 flex-1">
                <span className="text-[10px] uppercase tracking-widest text-amber-800">
                  {libro.genero}
                </span>

                {/* Enlace hacia el detalle del libro */}
                <Link to={`/libro/${encodeURIComponent(libro.id)}`}>
                  <h3 className="mt-2 font-serif text-xl font-medium text-stone-900 hover:text-amber-800">
                    {libro.titulo}
                  </h3>
                </Link>

                <p className="mt-1 text-xs text-stone-500">{libro.autor}</p>

                {/* Selector para cambiar el estado de lectura */}
                <select
                  value={libro.estado}
                  onChange={(e) => cambiarEstado(libro.id, e.target.value)}
                  aria-label={`Estado de lectura de ${libro.titulo}`}
                  className="mt-3 w-full cursor-pointer rounded-md border border-stone-300 bg-white p-2 text-xs text-stone-700"
                >
                  <option value="quiero-leer">Quiero leer</option>
                  <option value="leyendo">Leyendo</option>
                  <option value="leido">Leído</option>
                </select>
              </div>

              {/* Botón para eliminar el libro de la biblioteca */}
              <button
                type="button"
                onClick={() => quitarLibro(libro.id)}
                aria-label={`Eliminar ${libro.titulo}`}
                className="h-fit cursor-pointer text-stone-400 transition-colors hover:text-red-700"
              >
                <Trash2 size={18} strokeWidth={1.5} />
              </button>
            </article>
          ))}
        </section>

        {/* Mensaje cuando no hay libros en la sección */}
        {!cargando && !error && fallos === 0 && librosFiltrados.length === 0 && (
          <div className="mt-6 rounded-xl border border-stone-200 bg-white p-8 text-center">
            <BookOpen
              size={32}
              strokeWidth={1.2}
              className="mx-auto text-stone-400"
            />

            <h2 className="mt-4 font-serif text-2xl text-stone-900">
              {biblioteca.length === 0
                ? "Tu biblioteca está esperando"
                : "No hay libros en esta sección"}
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-stone-500">
              Explora nuevas historias y construye tu biblioteca personal
            </p>

            <Link
              to="/"
              className="mt-5 inline-block rounded-lg bg-amber-800 px-5 py-3 text-xs text-white no-underline hover:bg-amber-900"
            >
              Descubrir nuevos libros
            </Link>
          </div>
        )}
      </main>
    </>
  );
};

export default MisLibros;
