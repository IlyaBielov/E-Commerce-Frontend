import { createAsyncThunk } from '@reduxjs/toolkit';
import { getProduct } from '../api/products';

export const fetchProduct = createAsyncThunk(
  'products/fetchProduct',
  async (id: string, { signal }) => {
    return getProduct(id, signal);
  }
);
