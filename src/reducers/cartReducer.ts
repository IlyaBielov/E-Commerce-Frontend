type Product = {
  id: string;
  name: string;
  price: number;
};

type CartItem = Product & {
  quantity: number;
};

type CartAction =
  | { type: 'add'; payload: Product }
  | { type: 'remove'; payload: string };

export function cartReducer(
  state: CartItem[],
  action: CartAction
): CartItem[] {
  switch (action.type) {
    case 'add': {
      const product = action.payload;

      const existingItem = state.find(
        item => item.id === product.id
      );

      if (existingItem) {
        return state.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...state, { ...product, quantity: 1 }];
    }

    case 'remove': {
      return state.filter(item => item.id !== action.payload);
    }

    default:
      return state;
  }
}
