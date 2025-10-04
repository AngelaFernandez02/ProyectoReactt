function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark mb-4">
      <div className="container-fluid d-flex justify-content-between align-items-center">
          Fenty Beauty Store
    
        <ul className="navbar-nav flex-row">
          <li className="nav-item mx-2"><a href="#ubicaciones" className="nav-link text-white">Ubicaciones</a></li>
          <li className="nav-item mx-2"><a href="#productos" className="nav-link text-white">Nuestros productos</a></li>
          <li className="nav-item mx-2"><a href="#sobre" className="nav-link text-white">Sobre nosotros</a></li>
          <li className="nav-item mx-2"><a href="#contacto" className="nav-link text-white">Contacto</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
