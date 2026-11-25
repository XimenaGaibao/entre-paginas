
import { Link } from "react-router-dom"

// Componente que recibe la información de un libro mediante props
const LibroCard = ({ libro }) => {
  return (
    <Link
      to={`/libro/${libro.id}`}
      className="block font-mono text-inherit no-underline"
    >
      <article className="overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow hover:shadow-md">

        {/* Contenedor donde irá la portada del libro */}
        <div className="flex h-52 items-center justify-center bg-stone-100 p-5">

          {/* Espacio provisional para mostrar la portada */}
          <div className="flex h-full w-32 items-center justify-center rounded-md bg-stone-200 text-center font-mono text-xs font-normal text-stone-500">
            Portada pendiente
          </div>
        </div>

        {/* Información del libro recibida desde books.json */}
        <div className="p-4">

          {/* Género literario del libro */}
          <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-amber-800">
            {libro.genero}
          </span>

          {/* Título del libro */}
          <h3 className="mt-2 font-serif text-2xl font-medium leading-tight tracking-tight text-stone-900">
            {libro.titulo}
          </h3>

          {/* Nombre del autor */}
          <p className="mt-2 font-mono text-xs font-normal leading-relaxed text-stone-600">
            {libro.autor}
          </p>

          {/* Año de publicación */}
          <p className="mt-3 font-mono text-[11px] text-stone-500">
            {libro.anio_publicacion}
          </p>
        </div>
      </article>
    </Link>
  )
}

export default LibroCard
