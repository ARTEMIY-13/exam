import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import CharacterList from './CharacterList';

const mockCharacters = [
  {
    id: 1,
    name: 'Rick Sanchez',
    photo: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    status: 'Alive',
    species: 'Human',
  },
  {
    id: 2,
    name: 'Morty Smith',
    photo: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
    status: 'Alive',
    species: 'Human',
  },
];

describe('CharacterList', () => {
  it('відображає список усіх переданих персонажів', () => {
    render(<CharacterList characters={mockCharacters} />);

    const headings = screen.getAllByRole('heading');
    expect(headings).toHaveLength(2);
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Morty Smith')).toBeInTheDocument();
  });
});