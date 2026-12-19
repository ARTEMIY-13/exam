import { describe, it, expect } from 'vitest';
import { getPageRange } from './getPageRange';


describe('getPageRange', () => {
  it('повертає порожній масив, якщо сторінок 0 або менше',()=>{
    expect(getPageRange(1, 0)).toEqual([]);
    expect(getPageRange(1, -3)).toEqual([]);
  });

  it('коректно формує діапазон на першій сторінці',()=>{
    expect(getPageRange(1, 10)).toEqual([1, 2, 3, 4, 5])
  });

  it('центрує поточну сторінку в середині діапазону',()=>{
    expect(getPageRange(5, 10)).toEqual([3, 4, 5, 6, 7])
  });

  it('коректно формує діапазон на останній сторінці та коли сторінок мало',()=>{
    expect(getPageRange(10, 10)).toEqual([6, 7, 8, 9, 10]);
    expect(getPageRange(2, 3)).toEqual([1, 2, 3]);
  });
});