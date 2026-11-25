import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const RecomendacionCard = ({ libro }) => {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-200 bg-white font-mono">
      {/* Contenedor provisional de la portada */}
      <div className="flex h-52 items-center justify-center bg-stone-100 p-5">
        <div className="flex h-full w-32 items-center justify-center rounded-md bg-stone-200 text-center text-xs text-stone-500">
          Portada pendiente
        </div>
      </div>

      {/* Información del libro recomendado */}
      <div className="p-4">
        {/* Género literario */}
        <span className="text-[10px] font-medium uppercase tracking-widest text-amber-800">
          {libro.genero}
        </span>

        <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-stone-900">
          {libro.titulo}
        </h3>

        <p className="mt-2 text-xs text-stone-600">{libro.autor}</p>

        <p className="mt-2 text-[11px] text-stone-500">
          {libro.anio_publicacion}
        </p>

        <div className="mt-5 border-t border-stone-200 pt-4">
          <div className="flex items-center gap-2 text-amber-800">
            <Sparkles size={16} strokeWidth={1.5} />
            <h4 className="font-serif text-lg font-medium">
              ¿Por qué te lo recomendamos?
            </h4>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-stone-600">
            Este libro comparte temas con tus gustos literarios
          </p>

          {/* Muestra los temas que coinciden con las preferencias */}
          <div className="mt-3 flex flex-wrap gap-2">
            {libro.coincidencias.map((tema) => (
              <span
                key={tema}
                className="rounded-full bg-amber-50 px-3 py-1 text-[10px] capitalize text-amber-800"
              >
                {tema}
              </span>
            ))}
          </div>

          {/* Cantidad de coincidencias calculadas por el algoritmo */}
          <p className="mt-3 text-[11px] text-stone-500">
            {libro.puntuacion} temas en común
          </p>
        </div>

        {/* Enlace para consultar los detalles del libro */}
        <Link
          to={`/libro/${libro.id}`}
          className="mt-5 block rounded-lg bg-amber-800 px-4 py-3 text-center text-xs font-medium text-white no-underline transition-colors hover:bg-amber-900"
        >
          Ver libro
        </Link>
      </div>
    </article>
  );
};

export default RecomendacionCard;
