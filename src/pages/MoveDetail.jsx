import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMoveByName } from '../services/pokeApi';

export default function MoveDetail() {
  const { moveName } = useParams();
  const navigate = useNavigate();
  const [move, setMove] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setMove(null);
    setError(null);
    getMoveByName(moveName)
      .then((data) => setMove(data))
      .catch((err) => setError(err.message));
  }, [moveName]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!move) return <div className="alert alert-info">Cargando ficha del movimiento...</div>;

  const descripcion =
    move.flavor_text_entries.find((e) => e.language.name === 'es')?.flavor_text ||
    move.flavor_text_entries.find((e) => e.language.name === 'en')?.flavor_text ||
    'Sin descripción disponible.';

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
        <h2 className="h4 mb-0 text-capitalize">
          Movimiento: {move.name.replace('-', ' ')}
        </h2>
        <button onClick={() => navigate(-1)} className="btn btn-outline-light btn-sm">
          Volver atrás
        </button>
      </div>

      <div className="card-body">
        <p className="lead">{descripcion}</p>
        <div className="row text-center g-3 my-3">
          <div className="col-6 col-md-3">
            <div className="p-3 border rounded bg-light">
              <small className="text-muted d-block">Tipo</small>
              <strong className="text-capitalize">{move.type.name}</strong>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="p-3 border rounded bg-light">
              <small className="text-muted d-block">Potencia</small>
              <strong>{move.power ?? '-'}</strong>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="p-3 border rounded bg-light">
              <small className="text-muted d-block">Precisión</small>
              <strong>{move.accuracy ? `${move.accuracy}%` : '-'}</strong>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="p-3 border rounded bg-light">
              <small className="text-muted d-block">PP</small>
              <strong>{move.pp}</strong>
            </div>
          </div>
        </div>

        <h6 className="mt-4">Clase de daño: <span className="badge bg-info text-dark text-capitalize">{move.damage_class.name}</span></h6>
      </div>
    </div>
  );
}