import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Inicio</Link>
      <Link to="/contact">Contacto</Link>
      <Link to="/users">Usuarios</Link>
    </nav>
  );
}
