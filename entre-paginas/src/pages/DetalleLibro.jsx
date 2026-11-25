
import { Link, useParams } from "react-router-dom"
import libros from "../data/books.json"

// Componente que muestra los detalles de un libro
const DetalleLibro = () => {

  // Obtiene el ID del libro desde la URL
  const { id } = useParams()

  // Busca el libro que tenga el mismo ID
  // Number(id) convierte el ID de texto a número para poder compararlo
  const libro = libros.find((libro) => libro.id === Number(id))

  // Si el libro no existe, muestra un mensaje y permite volver al inicio
  if (!libro) {
    return (
      <main className="mx-auto max-w-4xl p-6 font-mono">
        <h1 className="mb-4 font-serif text-3xl font-medium text-stone-900">
          Libro no encontrado
        </h1>

        <Link to="/" className="font-mono text-xs text-amber-800 underline underline-offset-4">
          Volver al inicio
        </Link>
      </main>
    )
  }

  // Muestra la información del libro encontrado
  return (
    <main className="mx-auto max-w-4xl p-6 font-mono">

      {/* Enlace para regresar a la página principal */}
      <Link to="/" className="font-mono text-xs font-medium text-amber-800 hover:underline underline-offset-4">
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
      </article>
    </main>
  )
}

export default DetalleLibro
