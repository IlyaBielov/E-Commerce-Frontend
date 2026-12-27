import { useParams } from 'react-router';
import { useEffect } from 'react';
import { products } from '../products.ts';

function ProductPage() {
  const { id } = useParams();
  const product = products.find(item => item.id === id);
  const title = `${product?.name ?? 'Product not found'} | Furniture Store`;

  useEffect(() => {
    document.title = title;
  }, [title]);

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <main>
      <h1>{product.name}</h1>
      <p>Product ID: {product.id}</p>
    </main>
  );
}

export default ProductPage;
