import type {
  Product,
  ProductsResponse,
  ProductsQuery,
  PaginatedProductsResponse,
} from '../types/product';

export async function getProducts(signal: AbortSignal): Promise<ProductsResponse> {
  const response = await fetch('/api/v1/products', {
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to load products');
  }

  return response.json();
}

export async function getProduct(
  id: string,
  signal: AbortSignal
): Promise<Product> {
  const response = await fetch(`/api/v1/products/${id}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to load product');
  }

  const data = await response.json();

  return data.product;
}

export async function getProductsPage(
  { page, limit }: ProductsQuery,
  signal: AbortSignal
): Promise<PaginatedProductsResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const response = await fetch(
    `/api/v1/products?${params}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error('Failed to load products');
  }

  return response.json();
}
