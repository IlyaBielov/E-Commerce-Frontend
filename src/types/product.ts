export type Product = {
  id: string;
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  inventory: number;
  averageRating: number;
  numOfReviews: number;
};

export type ProductsResponse = {
  products: Product[];
  count: number;
};

export type ProductsQuery = {
  page: number;
  limit: number;
  search?: string;
  category?: string;
  sort?: string;
};

export type PaginatedProductsResponse = {
  products: Product[];
  count: number;
  totalProducts: number;
  page: number;
  limit: number;
  totalPages: number;
};
