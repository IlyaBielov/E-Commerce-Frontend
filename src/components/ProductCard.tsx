import './ProductCard.css';
import { formatPrice } from '../utils/formatPrice';
import type { ReactNode } from 'react';
import { useState } from 'react';

type ProductCardProps = {
  name: string;
  price: number;
  category: string,
  description?: string;
  action?: ReactNode;
};

function ProductCard({ name, price, description, action }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  const stock = 5;

  function handleIncrease() {
    setQuantity(quantity + 1);
  }

  function handleDecrease() {
    setQuantity(quantity - 1);
  }

  function handleCheckQuantity() {
    setTimeout(() => {
      console.log('Quantity:', quantity);
    }, 3000);
  }


  const totalPrice = price * quantity;

  return (
    <article className="product-card">
      <img src="/couch.jpeg" alt={name} width={300}/>

      <h2>{name}</h2>

      <p>{formatPrice(price)}</p>

      {description && <p>{description}</p>}

      <p>Quantity: {quantity}</p>

      <button onClick={handleIncrease} disabled={quantity >= stock}>+</button>
      <button onClick={handleDecrease} disabled={quantity === 1}>-</button>

      <p>Total: {formatPrice(totalPrice)}</p>

      <button onClick={handleCheckQuantity}>
        Check quantity
      </button>

      {action}
    </article>
  );
}

export default ProductCard;
