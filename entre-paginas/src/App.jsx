import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import DetalleLibro from "./pages/DetalleLibro"
import BuscarLibros from "./pages/BuscarLibros"
import MisLibros from "./pages/MisLibros"
import Perfil from "./pages/Perfil"
import BottomNav from "./components/BottomNav"
import GustosLiterarios from "./pages/GustosLiterarios"
import "./styles/App.css"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/libro/:id" element= {<DetalleLibro/>} />
        <Route path= "/buscar" element= {<BuscarLibros/>} />
        <Route path= "/mis-libros" element= {<MisLibros/>} />
        <Route path= "/perfil" element= {<Perfil/>} />
        <Route path= "/gustos-literarios" element= {<GustosLiterarios/>} />
      </Routes>

      <BottomNav/>
    </BrowserRouter>
  )
}

export default App