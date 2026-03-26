import create from 'zustand';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addToCart: (item: CartItem) => {
    const existingItem = get().items.find(i => i.id === item.id);
    if (existingItem) {
      set(state => ({
        items: state.items.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }));
    } else {
      set(state => ({ items: [...state.items, { ...item, quantity: 1 }] }));
    }
  },
  removeFromCart: (id: string) => {
    set(state => ({
      items: state.items.filter(i => i.id !== id)
    }));
  },
  clearCart: () => {
    set({ items: [] });
  }
}));

export default useCartStore;
