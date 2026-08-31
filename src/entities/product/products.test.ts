import { describe, expect, it } from 'vitest';
import { PRODUCTS, searchProducts, nutrientsForPortion } from './products';

describe('searchProducts', () => {
  it('находит продукт по подстроке', () => {
    const res = searchProducts('куриц');
    expect(res.some((p) => p.id === 'chicken')).toBe(true);
  });

  it('регистронезависимый поиск', () => {
    expect(searchProducts('ЯБЛОКО').some((p) => p.id === 'apple')).toBe(true);
  });

  it('короткий запрос отдаёт список по умолчанию', () => {
    expect(searchProducts('a').length).toBeGreaterThan(0);
  });

  it('несуществующий продукт даёт пустой результат', () => {
    expect(searchProducts('неттакого')).toHaveLength(0);
  });
});

describe('nutrientsForPortion', () => {
  it('пересчитывает КБЖУ пропорционально порции', () => {
    const chicken = PRODUCTS.find((p) => p.id === 'chicken')!;
    const n = nutrientsForPortion(chicken, 200);
    expect(n.calories).toBe(274);
    expect(n.protein).toBe(58);
  });
});
