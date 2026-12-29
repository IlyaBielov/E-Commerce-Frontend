import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product } from '../types/product';

type UpdateReview = {
  reviewId: string;
  productId: string;
  rating: number;
};

export const productsApi = createApi({
  reducerPath: 'productsApi',

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.MODE === 'test' ? 'http://localhost/api/v1/' : '/api/v1/',
  }),

  tagTypes: ['Product'],

  endpoints: builder => ({
    getProduct: builder.query<Product, string>({
      query: id => `products/${id}`,

      transformResponse: (response: { product: Product }) => response.product,

      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),

    updateReview: builder.mutation<unknown, UpdateReview>({
      query: ({ reviewId, rating }) => ({
        url: `reviews/${reviewId}`,
        method: 'PATCH',
        body: { rating },
      }),

      invalidatesTags: (_result, error, { productId }) =>
        error ? [] : [{ type: 'Product', id: productId }],
    }),
  }),
});

export const { useGetProductQuery, useUpdateReviewMutation } = productsApi;
