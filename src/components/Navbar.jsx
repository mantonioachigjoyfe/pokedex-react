import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!busqueda.trim()) return;
    navigate(`/pokemon/${busqueda.trim().toLowerCase()}`);
    setBusqueda('');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">Pokédex React</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio (Listado)</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/pokemon/25">Ficha Pikachu (#25)</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/movimiento/thunderbolt">Movimiento Rayo</Link>
            </li>
          </ul>

          <form className="d-flex gap-2" onSubmit={handleSearch}>
            <input
              className="form-control form-control-sm"
              type="text"
              placeholder="ID o nombre Pokémon..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <button className="btn btn-dark btn-sm" type="submit">Buscar</button>
          </form>
        </div>
      </div>
    </nav>
  );
}