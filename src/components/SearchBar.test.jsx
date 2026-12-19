import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SearchBar from './SearchBar';

describe('SearchBar', () => {
  it('викликає onChange під час введення тексту', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <SearchBar
        value=""
        onChange={handleChange}
        status=""
        onStatusChange={vi.fn()}
      />
    );

    const input = screen.getByRole('textbox', { name: /пошук/i });
    await user.type(input, 'R');

    expect(handleChange).toHaveBeenCalledWith('R');
  });

  it('викликає onStatusChange при зміні фільтра статусу', async () => {
    const user = userEvent.setup();
    const handleStatusChange = vi.fn();

    render(
      <SearchBar
        value=""
        onChange={vi.fn()}
        status=""
        onStatusChange={handleStatusChange}
      />
    );

    const select = screen.getByRole('combobox', { name: /статус/i });
    await user.selectOptions(select, 'dead');

    expect(handleStatusChange).toHaveBeenCalledWith('dead');
  });

  it('показує кнопку очищення, коли поле не порожнє, і скидає значення', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <SearchBar
        value="Rick"
        onChange={handleChange}
        status=""
        onStatusChange={vi.fn()}
      />
    );

    const clearBtn = screen.getByRole('button', { name: /очистити/i });
    await user.click(clearBtn);

    expect(handleChange).toHaveBeenCalledWith('');
  });
});