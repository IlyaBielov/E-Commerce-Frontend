import { describe, it, expect } from 'vitest';
import { cartReducer } from './cartReducer';

const product = {
  id: '2',
  name: 'Classic Sofa',
  price: 35999,
};

describe('cartReducer', () => {
  it('adds a product to an empty cart', () => {
    const result = cartReducer([], {
      type: 'add',
      payload: product,
    });

    expect(result).toEqual([
      { ...product, quantity: 1 },
    ]);
  });

  it('increases quantity when adding the same product twice', () => {
    const result1 = cartReducer([], {
      type: 'add',
      payload: product,
    });

    const result2 = cartReducer(result1, {
      type: 'add',
      payload: product,
    });

    expect(result2).toEqual([
      { ...product, quantity: 2 },
    ]);
  });

  it('removes a product from the cart', () => {
    const secondProduct = {
      id: '3',
      name: 'Luxury Sofa',
      price: 45999,
    };

    const state = [
      { ...product, quantity: 2 },
      { ...secondProduct, quantity: 1 },
    ];

    const result = cartReducer(state, {
      type: 'remove',
      payload: product.id,
    });

    expect(result).toEqual([
      { ...secondProduct, quantity: 1 },
    ]);
  });

  it('returns an empty cart when removing the last product', () => {
    const state = [{ ...product, quantity: 3 }];

    const result = cartReducer(state, {
      type: 'remove',
      payload: product.id,
    });

    expect(result).toEqual([]);
  });
});
