import { describe, it, expect, beforeAll, afterAll, afterEach, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { store } from './store';
import { productsApi } from './productsApi';

let rating = 3;
let requestCount = 0;

const server = setupServer(
  http.get('http://localhost/api/v1/products/1', () => {
    requestCount++;

    return HttpResponse.json({
      product: {
        id: '1',
        name: 'Modern Sofa',
        averageRating: rating,
      },
    });
  }),

  http.patch('http://localhost/api/v1/reviews/10', async ({ request }) => {
    const body = (await request.json()) as { rating: number };

    rating = body.rating;

    return HttpResponse.json({
      review: { rating },
    });
  })
);

beforeAll(() => {
  server.listen({ onUnhandledFrame: 'error' });
});

afterEach(() => {
  server.resetHandlers();
  store.dispatch(productsApi.util.resetApiState());
  rating = 3;
  requestCount = 0;
});

afterAll(() => server.close());

describe('productsApi', () => {
  it('updates product rating after review mutation', async () => {
    const query = store.dispatch(productsApi.endpoints.getProduct.initiate('1'));

    const product = await query.unwrap();

    expect(product.averageRating).toBe(3);
    expect(requestCount).toBe(1);

    await store
      .dispatch(
        productsApi.endpoints.updateReview.initiate({
          reviewId: '10',
          productId: '1',
          rating: 5,
        })
      )
      .unwrap();

    await vi.waitFor(() => {
      const result = productsApi.endpoints.getProduct.select('1')(store.getState());

      expect(result.data?.averageRating).toBe(5);
      expect(requestCount).toBe(2);
    });

    query.unsubscribe();
  });
});
