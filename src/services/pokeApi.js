const BASE_URL = 'https://pokeapi.co/api/v2';

export async function getPokemons(limit = 20, offset = 0) {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  const data = await res.json();
  const detalles = await Promise.all(
    data.results.map((p) => fetch(p.url).then((r) => r.json()))
  );
  return detalles;
}

export async function getPokemonById(id) {
  const res = await fetch(`${BASE_URL}/pokemon/${id}`);
  if (!res.ok) throw new Error('Pokémon no encontrado');
  return await res.json();
}

export async function getMoveByName(moveName) {
  const res = await fetch(`${BASE_URL}/move/${moveName}`);
  if (!res.ok) throw new Error('Movimiento no encontrado');
  return await res.json();
}