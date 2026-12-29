import { Link } from 'react-router';
import { useAppSelector } from '../store/hooks';
import { selectTotalPrice, selectTotalQuantity } from '../store/cartSelectors';
import { formatPrice } from '../utils/formatPrice.ts';
import { useFavoritesStore } from '../store/favoritesStore.ts';

function Header() {
  const totalQuantity = useAppSelector(selectTotalQuantity);
  const totalPrice = useAppSelector(selectTotalPrice);

  const favoritesCount = useFavoritesStore(state => state.favorites.length);
  const clearFavorites = useFavoritesStore(state => state.clearFavorites);

  return (
    <header>
      <h1>Furniture Store</h1>

      <p>{totalQuantity ? `Cart: ${totalQuantity}` : 'Cart is empty'}</p>

      <p>Total: {formatPrice(totalPrice)}</p>

      <p>❤️ Favorites: {favoritesCount}</p>

      <button
        type="button"
        onClick={clearFavorites}
        disabled={favoritesCount === 0}
      >
        Clear Favorites
      </button>

      <Link to="/profile">Profile</Link>
    </header>
  );
}

export default Header;
