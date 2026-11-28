import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Bookmark, BookmarkCheck, Star } from "lucide-react";

import { obtenerLibroPorId } from "../services/libros";

import {
  agregarLibro,
  eliminarLibro,
  libroGuardado,
} from "../services/BibliotecaService";

// Componente que muestra los detalles de un libro
const DetalleLibro = () => {
  // Obtiene el ID del libro desde la URL
  const { id } = useParams();

  // Estado del libro recibido desde la API
  const [libro, setLibro] = useState(null);

  // Estados de carga y error
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Consultar el libro cuando cambie su identificador
  useEffect(() => {
    let activo = true;

    obtenerLibroPorId(id)
      .then((datos) => {
        if (activo) {
          setLibro(datos);
          setError("");
          setCargando(false);
        }
      })
      .catch((error) => {
        if (activo) {
          setLibro(null);
          setError("No fue posible encontrar el libro.");
          setCargando(false);
          console.error(error);
        }
      });

    return () => {
      activo = false;
    };
  }, [id]);

  // Mostrar el estado de carga
  if (cargando || (libro && libro.id !== id)) {
    return (
      <main className="mx-auto max-w-4xl p-6 font-mono">
        <p className="mt-8 text-center text-sm text-stone-500">
          Cargando información del libro...
        </p>
      </main>
    );
  }

  // Mostrar un mensaje si el libro no existe
  if (error || !libro) {
    return (
      <main className="mx-auto max-w-4xl p-6 font-mono">
        <h1 className="mb-4 font-serif text-3xl font-medium text-stone-900">
          Libro no encontrado
        </h1>

        <p className="mb-4 font-mono text-xs text-stone-600">
          {error}
        </p>

        <Link
          to="/"
          className="font-mono text-xs text-amber-800 underline underline-offset-4"
        >
          Volver al inicio
        </Link>
      </main>
    );
  }

  return <InformacionLibro key={libro.id} libro={libro} />;
};

// Componente encargado de mostrar la información del libro
const InformacionLibro = ({ libro }) => {

  // Comprueba si el libro está guardado en la biblioteca
  const [guardado, setGuardado] = useState(
    () => libroGuardado(libro.id)
  );

  // Controlar errores al cargar la portada
  const [errorPortada, setErrorPortada] = useState(null);

  // Agregar o eliminar un libro de la biblioteca personal
  const gestionBiblioteca = () => {
    if (guardado) {
      eliminarLibro(libro.id);
      setGuardado(false);
    } else {
      agregarLibro(libro.id);
      setGuardado(true);
    }
  };

  return (
    <main className="mx-auto max-w-4xl p-6 pb-24 font-mono md:pb-8">

      {/* Enlace para regresar a la página principal */}
      <Link
        to="/"
        className="font-mono text-xs font-medium text-amber-800 underline-offset-4 hover:underline"
      >
        Volver
      </Link>

      <article className="mt-8 rounded-xl border border-stone-200 bg-white p-6">

        {/* Portada e información principal */}
        <div className="flex flex-col gap-6 sm:flex-row">

          {/* Portada del libro */}
          <div className="mx-auto flex w-40 shrink-0 items-start justify-center sm:mx-0 sm:w-48">

            {libro.portada && errorPortada !== libro.portada ? (
              <img
                src={libro.portada}
                alt={`Portada de ${libro.titulo}`}
                className="w-full rounded-lg object-contain shadow-sm"
                onError={() => setErrorPortada(libro.portada)}
              />
            ) : (
              <div className="flex aspect-[2/3] w-full items-center justify-center rounded-lg bg-stone-100 p-4 text-center font-mono text-xs text-stone-500">
                Portada no disponible
              </div>
            )}

          </div>

          {/* Información principal del libro */}
          <div className="min-w-0 flex-1">

            {/* Género literario */}
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-amber-800">
              {libro.genero}
            </span>

            {/* Título */}
            <h1 className="mt-3 font-serif text-4xl font-medium leading-tight tracking-tight text-stone-900 sm:text-5xl">
              {libro.titulo}
            </h1>

            {/* Autor */}
            <p className="mt-3 font-mono text-sm leading-relaxed text-stone-600">
              Por {libro.autor}
            </p>

            {/* Saga literaria */}
            {libro.saga && (
              <p className="mt-2 font-mono text-xs text-stone-500">
                {libro.saga}
              </p>
            )}

            {/* Valoración */}
            {libro.valoracion != null && (
              <div className="mt-4 flex flex-wrap items-center gap-2">

                <Star
                  size={18}
                  className="fill-amber-600 text-amber-600"
                />

                <span className="font-mono text-sm font-medium text-stone-900">
                  {libro.valoracion.toFixed(2)}
                </span>

                {libro.cantidad_valoraciones != null && (
                  <span className="font-mono text-xs text-stone-500">
                    ({libro.cantidad_valoraciones.toLocaleString("es-CO")} valoraciones)
                  </span>
                )}

              </div>
            )}

            {/* Año de publicación */}
            {libro.anio_publicacion != null && (
              <p className="mt-3 font-mono text-xs text-stone-500">
                Publicado en {libro.anio_publicacion}
              </p>
            )}

          </div>
        </div>

        {/* Sinopsis del libro */}
        <section className="mt-8 border-t border-stone-200 pt-6">

          <h2 className="font-serif text-2xl font-medium text-stone-900">
            Sinopsis
          </h2>

          <p className="mt-4 whitespace-pre-line font-mono text-xs leading-loose text-stone-600 sm:text-sm">
            {libro.sinopsis || "No hay una sinopsis disponible."}
          </p>

        </section>

        {/* Géneros y etiquetas literarias */}
        {libro.generos?.length > 0 && (
          <section className="mt-8">

            <h2 className="font-serif text-2xl font-medium text-stone-900">
              Géneros literarios
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {libro.generos.map((genero) => (
                <span
                  key={genero}
                  className="rounded-full bg-stone-100 px-3 py-1 font-mono text-xs text-stone-700"
                >
                  {genero}
                </span>
              ))}
            </div>

          </section>
        )}

        {/* Información bibliográfica */}
        <section className="mt-8 border-t border-stone-200 pt-6">

          <h2 className="font-serif text-2xl font-medium text-stone-900">
            Información del libro
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-4">

            {/* Cantidad de páginas */}
            {libro.paginas != null && (
              <div>
                <p className="text-xs text-stone-500">Páginas</p>
                <p className="mt-1 text-sm text-stone-900">
                  {libro.paginas}
                </p>
              </div>
            )}

            {/* Idioma */}
            {libro.idioma && libro.idioma !== "Desconocido" && (
              <div>
                <p className="text-xs text-stone-500">Idioma</p>
                <p className="mt-1 text-sm text-stone-900">
                  {libro.idioma}
                </p>
              </div>
            )}

            {/* Editorial */}
            {libro.editorial && libro.editorial !== "Desconocida" && (
              <div>
                <p className="text-xs text-stone-500">Editorial</p>
                <p className="mt-1 text-sm text-stone-900">
                  {libro.editorial}
                </p>
              </div>
            )}

            {/* Formato del libro */}
            {libro.formato && libro.formato !== "Desconocido" && (
              <div>
                <p className="text-xs text-stone-500">Formato</p>
                <p className="mt-1 text-sm text-stone-900">
                  {libro.formato}
                </p>
              </div>
            )}

            {/* ISBN */}
            {libro.isbn && (
              <div>
                <p className="text-xs text-stone-500">ISBN</p>
                <p className="mt-1 break-all text-sm text-stone-900">
                  {libro.isbn}
                </p>
              </div>
            )}

          </div>
        </section>

        {/* Acciones de la biblioteca personal */}
        <div className="mt-8 border-t border-stone-200 pt-6">

          <button
            type="button"
            onClick={gestionBiblioteca}
            aria-pressed={guardado}
            className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border px-5 py-3 font-mono text-xs font-medium transition-colors ${
              guardado
                ? "border-amber-800 bg-amber-50 text-amber-800"
                : "border-amber-800 bg-amber-800 text-white hover:bg-amber-900"
            }`}
          >

            {guardado ? (
              <BookmarkCheck size={18} strokeWidth={1.5} />
            ) : (
              <Bookmark size={18} strokeWidth={1.5} />
            )}

            {guardado
              ? "Guardado en mi biblioteca"
              : "Guardar en mi biblioteca"}

          </button>

          {guardado && (
            <p className="mt-3 text-center font-mono text-xs text-stone-500">
              Haz clic de nuevo para eliminarlo de tu biblioteca
            </p>
          )}

        </div>
      </article>
    </main>
  );
};

export default DetalleLibro;