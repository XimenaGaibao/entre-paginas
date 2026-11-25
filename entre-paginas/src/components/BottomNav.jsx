
import { NavLink } from "react-router-dom"
import { Compass, Search, BookOpen, UserRound } from "lucide-react"

// Componente de navegación inferior
const BottomNav = () => {

  // Define las opciones de navegación con sus rutas e iconos
  const opciones = [
    { nombre: "Descubrir", ruta: "/", icono: Compass },
    { nombre: "Buscar", ruta: "/buscar", icono: Search },
    { nombre: "Mis libros", ruta: "/mis-libros", icono: BookOpen },
    { nombre: "Perfil", ruta: "/perfil", icono: UserRound },
  ]

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white px-4 py-3 md:hidden"
    >
      <div className="flex items-center justify-around">

        {/* Recorre las opciones de navegación */}
        {opciones.map((opcion) => {
          const Icono = opcion.icono

          return (
            <NavLink
              key={opcion.ruta}
              to={opcion.ruta}
              end
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 font-mono text-[10px] transition-colors ${
                  isActive
                    ? "font-medium text-amber-800"
                    : "text-stone-500"
                }`
              }
            >
              <Icono size={22} strokeWidth={1.5} />
              {opcion.nombre}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav
