import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

function FiltroGenero({
  generos,
  generoSeleccionado,
  setGeneroSeleccionado
}) {
  const [verTodos, setVerTodos] = useState(false);
  const [busquedaGenero, setBusquedaGenero] = useState("");

  // Géneros que se mostrarán inicialmente
  const generosPrincipales = generos.slice(0, 13);

  // Filtrar los géneros en el selector
  const generosFiltrados = generos.filter((genero) =>
    genero.toLowerCase().includes(
      busquedaGenero.toLowerCase().trim()
    )
  );

  // Mantener visible el género seleccionado
  const generosVisibles = generosPrincipales.includes(
    generoSeleccionado
  )
    ? generosPrincipales
    : [...generosPrincipales, generoSeleccionado];

  return (
    <section className="mb-6">
      <h2 className="mb-4 font-serif text-xl text-stone-900">
        Explora por género
      </h2>

      {/* Géneros principales */}
      <div className="flex flex-wrap gap-2">
        {generosVisibles.map((genero) => (
          <button
            key={genero}
            type="button"
            onClick={() => setGeneroSeleccionado(genero)}
            className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
              generoSeleccionado === genero
                ? "border-amber-800 bg-amber-800 text-white"
                : "border-stone-300 bg-white text-stone-700 hover:border-amber-800"
            }`}
          >
            {genero}
          </button>
        ))}

        {/* Botón para consultar los demás géneros */}
        {generos.length > 13 && (
          <button
            type="button"
            onClick={() => setVerTodos(!verTodos)}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 font-mono text-xs text-amber-800"
          >
            {verTodos ? "Ver menos" : "Ver todos"}

            {verTodos ? (
              <ChevronUp size={14} />
            ) : (
              <ChevronDown size={14} />
            )}
          </button>
        )}
      </div>

      {/* Selector de todos los géneros */}
      {verTodos && (
        <div className="mt-4 rounded-xl border border-stone-200 bg-white p-4">

          <input
            type="text"
            placeholder="Buscar género..."
            value={busquedaGenero}
            onChange={(e) => setBusquedaGenero(e.target.value)}
            className="mb-4 w-full rounded-lg border border-stone-300 px-4 py-3 font-mono text-xs outline-none focus:border-amber-800"
          />

          {/* Contenedor con desplazamiento interno */}
          <div className="max-h-60 overflow-y-auto">
            <div className="flex flex-wrap gap-2">
              {generosFiltrados.map((genero) => (
                <button
                  key={genero}
                  type="button"
                  onClick={() => {
                    setGeneroSeleccionado(genero);
                    setVerTodos(false);
                    setBusquedaGenero("");
                  }}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs ${
                    generoSeleccionado === genero
                      ? "border-amber-800 bg-amber-800 text-white"
                      : "border-stone-200 bg-white text-stone-700 hover:border-amber-800"
                  }`}
                >
                  {genero}
                </button>
              ))}
            </div>

            {generosFiltrados.length === 0 && (
              <p className="text-center font-mono text-xs text-stone-500">
                No se encontraron géneros.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default FiltroGenero;