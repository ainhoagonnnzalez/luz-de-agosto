// Link y NavLink sirven para cambiar de página SIN recargar el navegador
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      {/* El nombre del estudio lleva al inicio al hacer clic */}
      <Link to="/" className="navbar-logo">
        Estudio Luz de Agosto
      </Link>

      <nav className="navbar-links">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/galeria">Galería</NavLink>
        <NavLink to="/servicios">Servicios</NavLink>
        <NavLink to="/sobre-nosotros">Sobre nosotros</NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
      </nav>
    </header>
  )
}

export default Navbar