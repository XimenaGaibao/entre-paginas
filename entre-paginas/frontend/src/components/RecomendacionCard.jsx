import { Link } from "react-router-dom";
import { Sparkles, Star } from "lucide-react";
import { useState } from "react";

const RecomendacionCard = ({ libro }) => {

  // Controlar errores al cargar la portada
  const [errorPortada, setErrorPortada] = useState(null);

  // Obtener las etiquetas literarias compartidas
  const coincidencias = libro.coincidencias || [];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white font-mono">

      {/* Contenedor de la portada */}
      <div className="flex h-52 items-center justify-center bg-stone-100 p-5">

        {libro.portada && errorPortada !== libro.portada ? (
          <img
            src={libro.portada}
            alt={`Portada de ${libro.titulo}`}
            className="h-full max-w-full rounded-md object-contain"
            loading="lazy"
            onError={() => setErrorPortada(libro.portada)}
          />
        ) : (
          <div className="flex h-full w-32 items-center justify-center rounded-md bg-stone-200 p-2 text-center text-xs text-stone-500">
            Portada no disponible
          </div>
        )}

      </div>

      {/* Información del libro recomendado */}
      <div className="flex flex-1 flex-col p-4">

        {/* Género literario */}
        <span className="text-[10px] font-medium uppercase tracking-widest text-amber-800">
          {libro.genero}
        </span>

        {/* Título */}
        <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-stone-900">
          {libro.titulo}
        </h3>

        {/* Autor */}
        <p className="mt-2 text-xs text-stone-600">
          {libro.autor}
        </p>

        {/* Valoración e idioma */}
        <div className="mt-3 flex flex-wrap items-center gap-3">

          {libro.valoracion != null && (
            <div className="flex items-center gap-1">
              <Star
                size={14}
                className="fill-amber-600 text-amber-600"
              />

              <span className="text-xs text-stone-600">
                {libro.valoracion.toFixed(2)}
              </span>
            </div>
          )}

          {libro.idioma && (
            <span className="text-xs text-stone-500">
              {libro.idioma}
            </span>
          )}

        </div>

        {/* Explicación de la recomendación */}
        <div className="mt-5 border-t border-stone-200 pt-4">

          <div className="flex items-center gap-2 text-amber-800">
            <Sparkles size={16} strokeWidth={1.5} />

            <h4 className="font-serif text-lg font-medium">
              ¿Por qué te lo recomendamos?
            </h4>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-stone-600">
            {coincidencias.length > 0
              ? "Este libro comparte características literarias con tus libros favoritos."
              : "El recomendador identificó similitudes entre su contenido y tus preferencias literarias."}
          </p>

          {/* Etiquetas literarias compartidas */}
          {coincidencias.length > 0 && (
            <>
              <div className="mt-3 flex flex-wrap gap-2">

                {coincidencias.map((tema) => (
                  <span
                    key={tema}
                    className="rounded-full bg-amber-50 px-3 py-1 text-[10px] capitalize text-amber-800"
                  >
                    {tema}
                  </span>
                ))}

              </div>

              {/* Cantidad de coincidencias */}
              <p className="mt-3 text-[11px] text-stone-500">
                {coincidencias.length === 1
                  ? "1 etiqueta literaria en común"
                  : `${coincidencias.length} etiquetas literarias en común`}
              </p>
            </>
          )}

        </div>

        {/* Enlace para consultar los detalles del libro */}
        <div className="mt-auto pt-5">
          <Link
            to={`/libro/${encodeURIComponent(libro.id)}`}
            className="block rounded-lg bg-amber-800 px-4 py-3 text-center text-xs font-medium text-white no-underline transition-colors hover:bg-amber-900"
          >
            Ver libro
          </Link>
        </div>

      </div>
    </article>
  );
};

export default RecomendacionCard