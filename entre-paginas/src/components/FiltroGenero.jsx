

const FiltroGenero = ({
  generos,
  generoSeleccionado,
  setGeneroSeleccionado,
}) => {
  return (
    <div className="my-6">
      <h2 className="mb-3 font-serif text-lg text-stone-900">
        Explora por género
      </h2>

      {/* Contenedor flexible que permite distribuir los botones en varias filas */}
      <div className="flex flex-wrap gap-2">

        {/* Recorre los géneros disponibles y crea un botón por cada uno */}
        {generos.map((genero) => (
          <button
            key={genero}
            type="button"
            onClick={() => setGeneroSeleccionado(genero)}
            aria-pressed={generoSeleccionado === genero}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              generoSeleccionado === genero
                ? "border-amber-800 bg-amber-800 text-white"
                : "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
            }`}
          >
            {/* Muestra el nombre del género */}
            {genero}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FiltroGenero
