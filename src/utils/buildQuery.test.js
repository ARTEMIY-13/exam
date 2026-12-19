import { describe, it, expect } from 'vitest';
import { buildQuery } from './buildQuery';

describe('buildQuery',()=>{
  it('повертає порожній рядок, якщо параметри відсутні або порожні', () => {
    expect(buildQuery()).toBe('');
    expect(buildQuery({ name: '', status: '', page: 1 })).toBe('');
    expect(buildQuery({ name: '   ', status: '' })).toBe('');
  });

  it('формує рядок запиту з усіх переданих параметрів',()=>{
    expect(buildQuery({ name: 'Rick', status: 'alive', page: 2 })).toBe(
      '?name=Rick&status=alive&page=2'
    );
  });

  it('пропускає порожні параметри та першу сторінку',()=>{
    expect(buildQuery({ name: '', status: 'dead', page: 1 })).toBe(
      '?status=dead'
    );
    expect(buildQuery({ name: 'Morty', page: 1 })).toBe('?name=Morty');
  });

  it('кодує спецсимволи та обрізає пробіли в імені',()=>{
    expect(buildQuery({ name: '  Rick & Morty  ' })).toBe(
      '?name=Rick+%26+Morty'
    );
  });
});