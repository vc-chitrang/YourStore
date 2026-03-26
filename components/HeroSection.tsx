import React from 'react';
import Image from 'next/image';

const HeroSection: React.FC = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-500 to-purple-600">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center space-x-8">
        <div className="text-white text-center md:text-left w-full md:w-1/2">
          <h1 className="text-4xl font-bold mb-4">Heal Your Soul, Transform Your Life</h1>
          <p className="text-xl mb-6">Discover handpicked healing crystals curated for love, peace, and abundance.</p>
          <a href="/products" className="bg-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-600 transition duration-300">Shop Now</a>
        </div>
        <div className="w-full md:w-1/2">
          <Image src="/crystal-image.png" alt="Crystal Image" width={400} height={400} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
