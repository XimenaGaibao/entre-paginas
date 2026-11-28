import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { useState } from "react";

// Componente que recibe la información de un libro mediante props
const LibroCard = ({ libro }) => {
  // Guardar la URL de la portada que presentó un error
  const [errorPortada, setErrorPortada] = useState(null);

  return (
    <Link
      to={`/libro/${encodeURIComponent(libro.id)}`}
      className="block font-mono text-inherit no-underline"
    >
      <article className="h-full overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow hover:shadow-md">
        {/* Contenedor de la portada del libro */}
        <div className="flex aspect-[4/5] items-center justify-center bg-stone-100 p-3 sm:p-5">
          {libro.portada && errorPortada !== libro.portada ? (
            <img
              src={libro.portada}
              alt={`Portada de ${libro.titulo}`}
              className="h-full max-w-full rounded-md object-contain"
              loading="lazy"
              onError={() => setErrorPortada(libro.portada)}
            />
          ) : (
            <div className="flex aspect-[2/3] h-full max-w-full items-center justify-center rounded-md bg-stone-200 p-2 text-center font-mono text-[10px] text-stone-500">
              Portada no disponible
            </div>
          )}
        </div>

        {/* Información del libro recibida desde la API */}
        <div className="p-3 sm:p-4">
          {/* Género literario */}
          <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-amber-800">
            {libro.genero}
          </span>

          {/* Título del libro */}
          <h3 className="mt-2 line-clamp-3 font-serif text-lg font-medium leading-tight text-stone-900 sm:text-xl lg:text-2xl">
            {libro.titulo}
          </h3>

          {/* Nombre del autor */}
          <p className="mt-2 line-clamp-2 font-mono text-xs font-normal leading-relaxed text-stone-600">
            {libro.autor}
          </p>

          {/* Valoración del libro */}
          {libro.valoracion != null && (
            <div className="mt-3 flex items-center gap-1">
              <Star size={14} className="fill-amber-600 text-amber-600" />

              <span className="font-mono text-xs text-stone-600">
                {libro.valoracion.toFixed(2)}
              </span>
            </div>
          )}

          {/* Año de publicación, si está disponible */}
          {libro.anio_publicacion != null && (
            <p className="mt-3 font-mono text-[11px] text-stone-500">
              {libro.anio_publicacion}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
};

export default LibroCard;
