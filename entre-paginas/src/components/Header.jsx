
const Header = () => {
  return (
    <header className="header">
        <a href="/" className="header-logo">
         Entre Páginas
        </a>

        <div className="header-actions">
            <button className="header-icon"
            type="button"
            aria-label="Buscar libros"
            onClick={() => {
                document.getElementById("buscador-libros")?.focus()
            }}>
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
            </button>
            <div className="header-avatar" aria-label="Perfil">X</div>
        </div>
    </header>
  )
}

export default Header