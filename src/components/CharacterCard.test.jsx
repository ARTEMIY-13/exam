import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import CharacterCard from './CharacterCard';

const mockChar = {
  id: 1,
  name: 'Rick Sanchez',
  photo: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  status: 'Alive',
  species: 'Human',
};

describe('CharacterCard', () => {
  it('відображає ім’я, фото, статус українською та вид персонажа', () => {
    render(<CharacterCard char={mockChar} />);

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();

    const img = screen.getByRole('img', { name: 'Rick Sanchez' });
    expect(img).toHaveAttribute('src', mockChar.photo);

    expect(screen.getByText(/Живий/i)).toBeInTheDocument();
    expect(screen.getByText(/Human/i)).toBeInTheDocument();
  });
});