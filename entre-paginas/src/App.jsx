
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Layout from "./components/Layout"
import Home from "./pages/Home"
import DetalleLibro from "./pages/DetalleLibro"
import BuscarLibros from "./pages/BuscarLibros"
import MisLibros from "./pages/MisLibros"
import Perfil from "./pages/Perfil"
import GustosLiterarios from "./pages/GustosLiterarios"
import Recomendaciones from "./pages/Recomendaciones"
import Estadisticas from "./pages/Estadisticas"

import "./styles/App.css"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Todas estas páginas comparten el mismo Layout */}
        <Route element={<Layout />}>

          <Route path="/" element={<Home />} />
          <Route path="/libro/:id" element={<DetalleLibro />} />
          <Route path="/buscar" element={<BuscarLibros />} />
          <Route path="/mis-libros" element={<MisLibros />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/gustos-literarios" element={<GustosLiterarios />} />
          <Route path="/recomendaciones" element={<Recomendaciones />} />
          <Route path="/estadisticas" element={<Estadisticas />} />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
