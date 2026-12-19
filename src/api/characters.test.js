import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchCharacters } from './characters';

describe('fetchCharacters', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('успішна відповідь повертає відформатований список персонажів та info і викликає fetch з очікуваним URL', async () => {
    const mockApiResponse = {
      info: { pages: 42 },
      results: [
        {
          id: 1,
          name: 'Rick Sanchez',
          image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
          status: 'Alive',
          species: 'Human',
        },
      ],
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockApiResponse,
    });

    const data = await fetchCharacters({ name: 'Rick', status: 'alive', page: 2 });

    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?name=Rick&status=alive&page=2'
    );
    expect(data).toEqual({
      results: [
        {
          id: 1,
          name: 'Rick Sanchez',
          photo: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
          status: 'Alive',
          species: 'Human',
        },
      ],
      info: { pages: 42 },
    });
  });

  it('відповідь 404 повертає порожній список, а не помилку', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
    });

    const data = await fetchCharacters({ name: 'unknown_character_123' });

    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?name=unknown_character_123'
    );
    expect(data).toEqual({ results: [], info: { pages: 0 } });
  });

  it('відповідь 500 кидає помилку', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(fetchCharacters()).rejects.toThrow('HTTP 500');
    expect(fetch).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character');
  });

  it('відхилений fetch кидає помилку мережі', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'));

    await expect(fetchCharacters()).rejects.toThrow('Network error');
    expect(fetch).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character');
  });
});
