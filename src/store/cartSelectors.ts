import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';

export const selectCart = (state: RootState) => state.cart;

export const selectTotalQuantity = createSelector([selectCart], cart =>
  cart.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectTotalPrice = createSelector([selectCart], cart =>
  cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export const selectCartProductNames = createSelector([selectCart], cart =>
  cart.map(({ name }) => name)
);
