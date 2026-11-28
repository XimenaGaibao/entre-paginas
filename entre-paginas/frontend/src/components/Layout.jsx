
import { Outlet } from "react-router-dom"
import Header from "./Header"
import BottomNav from "./BottomNav"

// Componente que contiene la estructura compartida de la aplicación
const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col font-mono">

      {/* Encabezado compartido por todas las páginas */}
      <Header />

      {/* Renderiza el contenido de la ruta seleccionada */}
      <div className="flex-1 pb-24 md:pb-0">
        <Outlet />
      </div>

      {/* Navegación inferior para dispositivos móviles */}
      <BottomNav />

    </div>
  )
}

export default Layout
