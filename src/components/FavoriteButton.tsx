import { useFavoritesStore } from '../store/favoritesStore';

function FavoriteButton({ productId }: { productId: string }) {
  const isFavorite = useFavoritesStore(state => state.favorites.includes(productId));
  const toggleFavorite = useFavoritesStore(state => state.toggleFavorite);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(productId)}
      aria-pressed={isFavorite}
    >
      {isFavorite ? '❤️ Remove from favorites' : '🤍 Add to favorites'}
    </button>
  );
}

export default FavoriteButton;
