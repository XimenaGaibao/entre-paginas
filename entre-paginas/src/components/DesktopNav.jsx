
import { NavLink } from "react-router-dom"

// Componente de navegación para pantallas de escritorio
const DesktopNav = () => {

  // Define las opciones principales de navegación
  const opciones = [
    { nombre: "Descubrir", ruta: "/" },
    { nombre: "Buscar", ruta: "/buscar" },
    { nombre: "Mis libros", ruta: "/mis-libros" },
    { nombre: "Recomendaciones", ruta: "/recomendaciones" }
  ]

  return (
    <nav
      aria-label="Navegación de escritorio"
      className="hidden items-center gap-6 md:flex"
    >

      {/* Recorre las opciones y resalta la ruta activa */}
      {opciones.map((opcion) => (
        <NavLink
          key={opcion.ruta}
          to={opcion.ruta}
          end
          className={({ isActive }) =>
            `border-b-2 pb-1 font-mono text-xs no-underline transition-colors ${
              isActive
                ? "border-amber-800 font-medium text-amber-800"
                : "border-transparent text-stone-600 hover:text-amber-800"
            }`
          }
        >
          {opcion.nombre}
        </NavLink>
      ))}
    </nav>
  )
}

export default DesktopNav
