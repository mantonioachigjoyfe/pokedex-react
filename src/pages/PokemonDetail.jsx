import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPokemonById } from '../services/pokeApi';

export default function PokemonDetail() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setPokemon(null);
    setError(null);
    getPokemonById(id)
      .then((data) => setPokemon(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!pokemon) return <div className="alert alert-info">Cargando ficha de #{id}...</div>;

  const imagen =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default;

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-danger text-white d-flex justify-content-between align-items-center">
        <h2 className="h4 mb-0 text-capitalize">
          #{String(pokemon.id).padStart(3, '0')} - {pokemon.name}
        </h2>
        <Link to="/" className="btn btn-light btn-sm">Volver</Link>
      </div>

      <div className="card-body">
        <div className="row align-items-center mb-4">
          <div className="col-12 col-md-4 text-center">
            <img src={imagen} alt={pokemon.name} className="img-fluid" style={{ maxHeight: '220px' }} />
            <div className="mt-2">
              {pokemon.types.map((t) => (
                <span key={t.type.name} className="badge bg-primary text-capitalize me-1">
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>

          <div className="col-12 col-md-8">
            <h5>Datos Generales</h5>
            <ul className="list-group list-group-flush mb-3">
              <li className="list-group-item"><strong>Altura:</strong> {pokemon.height / 10} m</li>
              <li className="list-group-item"><strong>Peso:</strong> {pokemon.weight / 10} kg</li>
              <li className="list-group-item"><strong>Experiencia base:</strong> {pokemon.base_experience}</li>
              <li className="list-group-item">
                <strong>Habilidades:</strong>{' '}
                {pokemon.abilities.map((a) => a.ability.name).join(', ')}
              </li>
            </ul>

            <h5>Estadísticas Base</h5>
            {pokemon.stats.map((s) => (
              <div key={s.stat.name} className="mb-2">
                <div className="d-flex justify-content-between small text-capitalize">
                  <span>{s.stat.name}</span>
                  <strong>{s.base_stat}</strong>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div
                    className="progress-bar bg-danger"
                    style={{ width: `${Math.min(100, (s.base_stat / 160) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <h5>Movimientos (pulsa uno para abrir su ficha)</h5>
        <div className="d-flex flex-wrap gap-2 mt-2">
          {pokemon.moves.map((m) => (
            <Link
              key={m.move.name}
              to={`/movimiento/${m.move.name}`}
              className="btn btn-outline-secondary btn-sm text-capitalize"
            >
              {m.move.name.replace('-', ' ')}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}