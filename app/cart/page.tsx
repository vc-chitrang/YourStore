import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';

const CartPage = () => {
  const cartItems = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal);

  return (
    <div>
      <Navbar />
      {cartItems.length > 0 ? (
        <div>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id}>
                <img src={item.image} alt={item.name} width="100" height="100" />
                <span>{item.name}</span>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => useCartStore.getState().updateItemQuantity(item.id, parseInt(e.target.value))}
                />
                <span>${item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <div>Subtotal: ${subtotal}</div>
          <Link href="/checkout">
            <button>Proceed to Checkout</button>
          </Link>
        </div>
      ) : (
        <div>Your cart is empty. <Link href="/">Shop now</Link></div>
      )}
    </div>
  );
};

export default CartPage;
