import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { getProduct } from '../api/products';
import { formatPrice } from '../utils/formatPrice';
import { useQuery } from '@tanstack/react-query';
import FavoriteButton from './FavoriteButton';

function ProductPage() {
  const { id = '' } = useParams();

  const {
    data: product,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['products', id],
    queryFn: ({ signal }) => getProduct(id, signal),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    retry: 2,
    retryDelay: 1000,
  });

  useEffect(() => {
    document.title = product ? `${product.name} | Furniture Store` : 'Furniture Store';
  }, [product]);

  if (!id) {
    return <Link to="/">Back to catalog</Link>;
  }

  if (isError && !product) {
    return (
      <main>
        <h1>Failed to load product</h1>

        <button onClick={() => refetch()}>Try Again</button>

        <Link to="/">Back to catalog</Link>
      </main>
    );
  }

  if (isPending || !product) {
    return <p role="status">Loading product...</p>;
  }

  return (
    <main>
      <Link to="/">← Back to catalog</Link>

      <button
        onClick={() => refetch()}
        disabled={isFetching}
      >
        {isFetching ? 'Updating...' : 'Refresh product'}
      </button>

      {isError && <p role="alert">Failed to update product</p>}

      <h1>{product.name}</h1>

      <img
        src={product.image}
        alt={product.name}
        width={400}
      />

      <h2>{formatPrice(product.price)}</h2>

      <FavoriteButton productId={product.id} />

      <p>{product.description}</p>
      <p>Category: {product.category}</p>
      <p>In stock: {product.inventory}</p>
      <p>Rating: {product.averageRating}</p>
      <p>Reviews: {product.numOfReviews}</p>
    </main>
  );
}

export default ProductPage;
