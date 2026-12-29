import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../types/product';

type CartProduct = Pick<Product, 'id' | 'name' | 'price'>;

type CartItem = CartProduct & {
  quantity: number;
};

const initialState: CartItem[] = [];

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    addItem(state, action: PayloadAction<CartProduct>) {
      const product = action.payload;

      const existingItem = state.find(item => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...product, quantity: 1 });
      }
    },

    removeItem(state, action: PayloadAction<string>) {
      return state.filter(item => item.id !== action.payload);
    },
  },
});

export const { addItem, removeItem } = cartSlice.actions;

export default cartSlice.reducer;
