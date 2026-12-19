import { buildQuery } from '../utils/buildQuery';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters({ name = '', status = '', page = 1 } = {}) {
  const url = `${BASE_URL}${buildQuery({ name, status, page })}`;

  const resp = await fetch(url);

  if (resp.status === 404) {
    return { results: [], info: { pages: 0 } };
  }

  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status}`);
  }

  const data = await resp.json();

  const results = data.results.map((char) => ({
    id: char.id,
    name: char.name,
    photo: char.image,
    status: char.status,
    species: char.species,
  }));

  return {
    results,
    info: data.info,
  };
}