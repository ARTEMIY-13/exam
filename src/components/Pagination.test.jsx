import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Pagination from './Pagination';

describe('Pagination', () => {
  it('блокує кнопку «Назад» на першій сторінці', () => {
    render(
      <Pagination currentPage={1} totalPages={5} onPageChange={vi.fn()} />
    );

    expect(screen.getByRole('button', { name: /назад/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /вперед/i })).not.toBeDisabled();
  });

  it('блокує кнопку «Вперед» на останній сторінці', () => {
    render(
      <Pagination currentPage={5} totalPages={5} onPageChange={vi.fn()} />
    );

    expect(screen.getByRole('button', { name: /вперед/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /назад/i })).not.toBeDisabled();
  });

  it('викликає onPageChange з новою сторінкою при кліку «Вперед» та «Назад»', async () => {
    const user = userEvent.setup();
    const handlePageChange = vi.fn();

    render(
      <Pagination currentPage={2} totalPages={5} onPageChange={handlePageChange} />
    );

    await user.click(screen.getByRole('button', { name: /вперед/i }));
    expect(handlePageChange).toHaveBeenCalledWith(3);

    await user.click(screen.getByRole('button', { name: /назад/i }));
    expect(handlePageChange).toHaveBeenCalledWith(1);
  });
});