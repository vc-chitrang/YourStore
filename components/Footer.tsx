import React from 'react';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-pink text-white p-4 flex flex-col items-center justify-between md:flex-row md:items-start">
      <div className="mb-4 md:mb-0">
        <img src="/logo.png" alt="YourStore Logo" width={100} height={50} />
        <p className="mt-2">Heal with intention</p>
      </div>
      <nav className="flex flex-col items-center md:flex-row space-y-4 md:space-x-4">
        <a href="/" className="hover:text-gray-300">Home</a>
        <a href="/shop" className="hover:text-gray-300">Shop</a>
        <a href="/categories" className="hover:text-gray-300">Categories</a>
        <a href="/about" className="hover:text-gray-300">About</a>
      </nav>
      <div className="flex flex-col items-center space-y-4">
        <p>Email: hello@yourstore.in</p>
        <p>WhatsApp: +91-XXXXXXXXXX</p>
        <div className="flex space-x-4">
          <a href="https://instagram.com/yourstore" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300"><FaInstagram size={24} /></a>
          <a href="https://facebook.com/yourstore" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300"><FaFacebookF size={24} /></a>
        </div>
      </div>
      <p className="mt-4">© 2023 YourStore. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
