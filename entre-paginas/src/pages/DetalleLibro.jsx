import { Link, useParams } from "react-router-dom";
import libros from "../data/books.json";
import { useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import {
  agregarLibro,
  eliminarLibro,
  libroGuardado,
} from "../services/BibliotecaService";

// Componente que muestra los detalles de un libro
const DetalleLibro = () => {
  // Obtiene el ID del libro desde la URL
  const { id } = useParams();

  // Busca el libro que tenga el mismo ID
  // Number(id) convierte el ID de texto a número para poder compararlo
  const libro = libros.find((libro) => libro.id === Number(id));

  // Comprueba si el libro ya está guardado en la biblioteca
  const [guardado, setGuardado] = useState(() => libroGuardado(Number(id)));

  // Agregar o eliminar un libro de la biblioteca personal, automaticamente el estado pricipal es quiero leer
  const gestionBiblioteca = () => {
    if (!libro) return;
    // Si el libro ya seguardo se elimina
    if (guardado) {
      eliminarLibro(libro.id);
      setGuardado(false);
    } else {
      agregarLibro(libro.id);
      setGuardado(true);
    }
  };

  // Si el libro no existe, muestra un mensaje y permite volver al inicio
  if (!libro) {
    return (
      <main className="mx-auto max-w-4xl p-6 font-mono">
        <h1 className="mb-4 font-serif text-3xl font-medium text-stone-900">
          Libro no encontrado
        </h1>

        <Link
          to="/"
          className="font-mono text-xs text-amber-800 underline underline-offset-4"
        >
          Volver al inicio
        </Link>
      </main>
    );
  }

  // Muestra la información del libro encontrado
  return (
    <main className="mx-auto max-w-4xl p-6 font-mono">
      {/* Enlace para regresar a la página principal */}
      <Link
        to="/"
        className="font-mono text-xs font-medium text-amber-800 hover:underline underline-offset-4"
      >
        Volver
      </Link>

      <article className="mt-8 rounded-xl border border-stone-200 bg-white p-6">
        {/* Género literario */}
        <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-amber-800">
          {libro.genero}
        </span>

        {/* Título del libro */}
        <h1 className="mt-3 font-serif text-4xl font-medium leading-tight tracking-tight text-stone-900 sm:text-5xl">
          {libro.titulo}
        </h1>

        {/* Autor */}
        <p className="mt-3 font-mono text-sm leading-relaxed text-stone-600">
          Por {libro.autor}
        </p>

        {/* Año de publicación */}
        <p className="mt-2 font-mono text-xs text-stone-500">
          Publicado en {libro.anio_publicacion}
        </p>

        <h2 className="mt-8 font-serif text-2xl font-medium text-stone-900">
          Temas del libro
        </h2>

        {/* Recorre la lista de temas y muestra cada uno como una etiqueta */}
        <div className="mt-3 flex flex-wrap gap-2">
          {libro.temas.map((tema) => (
            <span
              key={tema}
              className="rounded-full bg-stone-100 px-3 py-1 font-mono text-xs text-stone-700"
            >
              {tema}
            </span>
          ))}
        </div>

        {/* Acciones de la biblioteca personal */}
        <div className="mt-8 border-t border-stone-200 pt-6">
          {/* Permite guardar o eliminar el libro de la biblioteca */}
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
            {/* Cambia el icono según el estado del libro */}
            {guardado ? (
              <BookmarkCheck size={18} strokeWidth={1.5} />
            ) : (
              <Bookmark size={18} strokeWidth={1.5} />
            )}

            {/* Cambia el texto según el estado del libro */}
            {guardado
              ? "Guardado en mi biblioteca"
              : "Guardar en mi biblioteca"}
          </button>

          {/* Mensaje cuando el libro esta guardado */}
          {guardado &&(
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
