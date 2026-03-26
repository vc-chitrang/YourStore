import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'YourStore',
  description: 'A spiritual crystal store',
};

const sampleProducts = [
  { id: 1, name: 'Crystal A', price: 20, image: '/placeholder.jpg', category: 'Category 1' },
  { id: 2, name: 'Crystal B', price: 30, image: '/placeholder.jpg', category: 'Category 2' },
  { id: 3, name: 'Crystal C', price: 40, image: '/placeholder.jpg', category: 'Category 3' },
  { id: 4, name: 'Crystal D', price: 50, image: '/placeholder.jpg', category: 'Category 1' },
  { id: 5, name: 'Crystal E', price: 60, image: '/placeholder.jpg', category: 'Category 2' },
  { id: 6, name: 'Crystal F', price: 70, image: '/placeholder.jpg', category: 'Category 3' },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <Navbar />
      <HeroSection />
      <CategorySection />
      <section className="mt-10 text-center">
        <h2 className="text-3xl font-bold">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {sampleProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
