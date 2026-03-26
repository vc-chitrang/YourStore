import Image from 'next/image';
import { addToCart } from '../store/cartStore';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, image, category }) => {
  return (
    <div className="rounded-2xl shadow-md hover:scale-105 transition">
      <Image src={image} alt={name} width={300} height={300} placeholder="blur" blurDataURL="/placeholder.jpg" />
      <div className="p-4">
        <h3 className="font-bold">{name}</h3>
        <p className="text-sm text-pink-500">{category}</p>
        <p className="text-gray-800">${price.toFixed(2)}</p>
        <button onClick={() => addToCart(id)} className="bg-pink-500 text-white px-4 py-2 rounded">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
