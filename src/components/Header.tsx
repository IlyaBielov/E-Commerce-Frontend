import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Header() {
  const totalQuantity = useContext(CartContext);

  return (
    <header>
      <h1>Furniture Store</h1>
      <p>{totalQuantity ? `Cart: ${totalQuantity}` : `Cart is empty`}</p>
    </header>
  );
}

export default Header;
