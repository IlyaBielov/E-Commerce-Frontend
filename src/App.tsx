import './App.css';
import ProductCard from './components/ProductCard.tsx';
import { useReducer, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { products } from './products.ts';
import { useDebounce } from './hooks/useDebounce.ts';
import { cartReducer } from './reducers/cartReducer.ts';
import Header from './components/Header';
import { CartContext } from './context/CartContext';

function App() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [items, setItems] = useState(products);
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get('sort');
  const category = searchParams.get('category');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300).trim();

  const [secondSearch, setSecondSearch] = useState('');
  const secondDebouncedSearch = useDebounce(secondSearch, 2000);

  function handleFocusSearch() {
    searchInputRef.current?.focus();
  }

  function handleBlurSearch() {
    searchInputRef.current?.blur();
  }

  const sortedItems = sort === 'price'
    ? [...items].sort((a, b) => a.price - b.price)
    : items;

  const filteredItems = sortedItems.filter(product => {
    const matchesCategory =
      !category || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function handleUpdatePrice() {
    const updatedItems = items.map(product =>
      product.id === '2'
        ? { ...product, price: 29999 }
        : product
    );

    console.log(items === updatedItems);
    console.log(items[0] === updatedItems[0]);
    console.log(items[1] === updatedItems[1]);

    setItems(updatedItems);
  }

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params);
  }

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext value={totalQuantity}>
      <Header/>

      <main>
        <section>
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cart.map(item => (
              <div key={item.id}>
                <p>{item.name} × {item.quantity}</p>

                <button
                  onClick={() => dispatch({
                    type: 'remove',
                    payload: item.id,
                  })}
                >
                  Remove
                </button>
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
            onChange={event => setSearch(event.target.value)}
          />

          <input
            type="search"
            aria-label="Second search"
            placeholder="Second search..."
            value={secondSearch}
            onChange={event => setSecondSearch(event.target.value)}
          />

          <button onClick={handleFocusSearch}>
            Focus search
          </button>

          <button onClick={handleBlurSearch}>
            Blur search
          </button>

          <button onClick={() => updateParam('sort', 'price')}>
            Sort by price
          </button>

          <button onClick={() => updateParam('category', 'modern')}>
            Modern
          </button>

          <button onClick={() => updateParam('category', 'classic')}>
            Classic
          </button>

          <button onClick={() => updateParam('category', '')}>
            All
          </button>

          <button onClick={handleUpdatePrice}>
            Update price
          </button>
        </div>

        <p>First search: {debouncedSearch}</p>
        <p>Second search: {secondDebouncedSearch}</p>

        {filteredItems.length === 0 ? (
          <section>
            <h2>No products found</h2>
            <p>Please check back later.</p>
          </section>
        ) : (
          <div className="products-grid">
            {filteredItems.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                action={
                  <button
                    aria-label={`Add ${product.name} to cart`}
                    onClick={() => dispatch({
                      type: 'add',
                      payload: product,
                    })}
                  >
                    Add to cart
                  </button>
                }/>
            ))}
          </div>
        )}
      </main>
    </CartContext>
  );
}

export default App;
