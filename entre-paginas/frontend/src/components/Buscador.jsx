
const Buscador = ({busqueda, setBusqueda}) => {
  return (
    <div className="buscador">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <input id="buscador-libros" type="search" placeholder="Buscar libro por título o autor..."
            value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
            aria-label="Buscar libros" 
        />
    </div>
  )
}

export default Buscador