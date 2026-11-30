import { Link } from 'react-router-dom';

export default function PokemonCard({ pokemon }) {
  const imagen =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default;

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <Link to={`/pokemon/${pokemon.id}`} className="text-decoration-none text-dark">
        <div className="card h-100 shadow-sm text-center border-0">
          <div className="card-header bg-transparent border-0 text-end fw-bold text-muted">
            #{String(pokemon.id).padStart(3, '0')}
          </div>
          <img
            src={imagen}
            alt={pokemon.name}
            className="card-img-top mx-auto"
            style={{ width: '130px', height: '130px', objectFit: 'contain' }}
          />
          <div className="card-body">
            <h5 className="card-title text-capitalize fw-bold">{pokemon.name}</h5>
            <div>
              {pokemon.types.map((t) => (
                <span key={t.type.name} className="badge bg-secondary text-capitalize me-1">
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}