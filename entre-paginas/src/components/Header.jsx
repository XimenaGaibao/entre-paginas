import { Link } from "react-router-dom";
import { Search } from "lucide-react"
import DesktopNav from "./DesktopNav"

const Header = () => {
  return (
    <header className="header">
      <Link to="/" className="header-logo">
        Entre Páginas
      </Link>

      <DesktopNav />
      <div className="header-actions">
        <Link to="/buscar" className="header-search" aria-label="Buscar libros">
          <Search size={22} strokeWidth={1.5} />
        </Link>
        <Link
          to="/perfil"
          className="header-avatar"
          aria-label="Ir a mi perfil"
        >
          X
        </Link>
      </div>
    </header>
  );
};

export default Header;
