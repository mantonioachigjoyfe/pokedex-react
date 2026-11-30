import { useEffect, useState } from 'react';
import { getPokemons } from '../services/pokeApi';
import PokemonCard from '../components/PokemonCard';

export default function HomePage() {
  const [pokemons, setPokemons] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    getPokemons(20, 0)
      .then((data) => setPokemons(data))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) {
    return <div className="alert alert-info text-center">Cargando Pokédex...</div>;
  }

  return (
    <section>
      <h2 className="h4 mb-4">Listado de Pokémon</h2>
      <div className="row g-4">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </section>
  );
}