"use client";

import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import axios from 'axios';

const CheckoutPage = () => {
  const cartItems = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    pinCode: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/orders', { items: cartItems, totalPrice });
      clearCart();
      alert('Order placed successfully!');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  return (
    <div className="bg-pink-100 min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="fullName" className="block text-gray-700">Full Name</label>
            <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required className="w-full px-3 py-2 border rounded focus:outline-none focus:border-pink-500" />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded focus:outline-none focus:border-pink-500" />
          </div>
          <div className="mb-4">
            <label htmlFor="address" className="block text-gray-700">Address</label>
            <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} required className="w-full px-3 py-2 border rounded focus:outline-none focus:border-pink-500" />
          </div>
          <div className="mb-4">
            <label htmlFor="city" className="block text-gray-700">City</label>
            <input type="text" id="city" name="city" value={formData.city} onChange={handleChange} required className="w-full px-3 py-2 border rounded focus:outline-none focus:border-pink-500" />
          </div>
          <div className="mb-4">
            <label htmlFor="pinCode" className="block text-gray-700">PIN Code</label>
            <input type="text" id="pinCode" name="pinCode" value={formData.pinCode} onChange={handleChange} required className="w-full px-3 py-2 border rounded focus:outline-none focus:border-pink-500" />
          </div>
          <button type="submit" className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600">Place Order</button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
