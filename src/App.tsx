import './App.css';
import ProductCard from './components/ProductCard.tsx';
import { useRef, useState } from 'react';
import { getProducts, getProduct, getProductsPage } from './api/products';
import type { Product, ProductsResponse, PaginatedProductsResponse } from './types/product';
import { Link, useSearchParams } from 'react-router';
import { useDebounce } from './hooks/useDebounce.ts';
import Header from './components/Header';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { addItem, removeItem } from './store/cartSlice';
import { selectCart } from './store/cartSelectors.ts';
import FavoriteButton from './components/FavoriteButton';

type SortStrategy = (a: Product, b: Product) => number;

const sortStrategies = new Map<string, SortStrategy>([
  ['price', (a, b) => a.price - b.price],
  ['name', (a, b) => a.name.localeCompare(b.name)],
  ['averageRating', (a, b) => b.averageRating - a.averageRating],
]);

function App() {
  const dispatch = useAppDispatch();
  const cart = useAppSelector(selectCart);

  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get('sort');
  const category = searchParams.get('category');
  const rawPage = Number(searchParams.get('page'));
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const searchInputRef = useRef<HTMLInputElement>(null);

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300).trim();

  const [secondSearch, setSecondSearch] = useState('');
  const secondDebouncedSearch = useDebounce(secondSearch, 2000);

  const queryClient = useQueryClient();
  const limit = 2;

  const hasFilters = Boolean(debouncedSearch || category || sort);

  const { data, isPending, isError, error } = useQuery<
    ProductsResponse | PaginatedProductsResponse
  >({
    queryKey: hasFilters ? ['products'] : ['products', 'page', page, limit],

    queryFn: ({ signal }) =>
      hasFilters ? getProducts(signal) : getProductsPage({ page, limit }, signal),

    staleTime: 1000 * 60 * 5,
  });

  const items = data?.products ?? [];

  function handleFocusSearch() {
    searchInputRef.current?.focus();
  }

  function handleBlurSearch() {
    searchInputRef.current?.blur();
  }

  const strategy = sortStrategies.get(sort ?? '');

  const sortedItems = strategy ? [...items].sort(strategy) : items;

  const filteredItems = sortedItems.filter(product => {
    const matchesCategory = !category || product.category === category;

    const matchesSearch = product.name.toLowerCase().includes(debouncedSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const totalPages =
    data && 'totalPages' in data ? data.totalPages : Math.ceil(filteredItems.length / limit);

  const startIndex = (page - 1) * limit;

  const paginatedItems = hasFilters ? filteredItems.slice(startIndex, startIndex + limit) : items;

  function setPage(nextPage: number) {
    const params = new URLSearchParams(searchParams);

    if (nextPage === 1) {
      params.delete('page');
    } else {
      params.set('page', String(nextPage));
    }

    setSearchParams(params, { replace: true });
  }

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams);
    params.delete('page');

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params);
  }

  function prefetchProduct(id: string) {
    void queryClient
      .query({
        queryKey: ['products', id],
        queryFn: ({ signal }) => getProduct(id, signal),
        staleTime: 1000 * 60 * 5,
        gcTime: 1000 * 60 * 30,
      })
      .catch(() => undefined);
  }

  return (
    <>
      <Header />

      <main>
        <section>
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cart.map(item => (
              <div key={item.id}>
                <p>
                  {item.name} × {item.quantity}
                </p>

                <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
              </div>
            ))
          )}
        </section>

        <div className="catalog-controls">
          <input
            ref={searchInputRef}
            type="search"
            aria-label="Search products"
            placeholder="Search products..."
            value={search}
            onChange={event => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />

          <input
            type="search"
            aria-label="Second search"
            placeholder="Second search..."
            value={secondSearch}
            onChange={event => setSecondSearch(event.target.value)}
          />

          <button onClick={handleFocusSearch}>Focus search</button>

          <button onClick={handleBlurSearch}>Blur search</button>

          <button onClick={() => updateParam('sort', 'price')}>Sort by price</button>

          <button onClick={() => updateParam('sort', 'name')}>Sort by name</button>

          <button onClick={() => updateParam('sort', 'averageRating')}>Sort by rating</button>

          <button onClick={() => updateParam('sort', null)}>Reset sorting</button>

          <button onClick={() => updateParam('category', 'office')}>Office</button>

          <button onClick={() => updateParam('category', 'kitchen')}>Kitchen</button>

          <button onClick={() => updateParam('category', 'bedroom')}>Bedroom</button>

          <button onClick={() => updateParam('category', '')}>All</button>
        </div>

        <p>First search: {debouncedSearch}</p>
        <p>Second search: {secondDebouncedSearch}</p>

        {isPending ? (
          <p role="status">Loading products...</p>
        ) : isError ? (
          <p role="alert">{error.message}</p>
        ) : paginatedItems.length === 0 ? (
          <section>
            <h2>No products found</h2>
            <p>Please check back later.</p>
          </section>
        ) : (
          <div className="products-grid">
            {paginatedItems.map(product => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                action={
                  <>
                    <Link
                      to={`/products/${product.id}`}
                      onMouseEnter={() => prefetchProduct(product.id)}
                      onFocus={() => prefetchProduct(product.id)}
                    >
                      View Details
                    </Link>

                    <button
                      aria-label={`Add ${product.name} to cart`}
                      onClick={() => dispatch(addItem(product))}
                    >
                      Add to cart
                    </button>

                    <FavoriteButton productId={product.id} />
                  </>
                }
              />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Pagination">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </nav>
        )}
      </main>
    </>
  );
}

export default App;
