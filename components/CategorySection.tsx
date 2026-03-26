import Link from 'next/link';

const categories = [
  { name: 'Crystals', slug: 'crystals', emoji: '💎' },
  { name: 'Bracelets', slug: 'bracelets', emoji: '📿' },
  { name: 'Mala Beads', slug: 'mala-beads', emoji: '🧿' },
  { name: 'Gift Sets', slug: 'gift-sets', emoji: '🎁' }
];

const CategorySection = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {categories.map((category) => (
        <Link key={category.slug} href={`/category/${category.slug}`}>
          <a className="bg-pink-100 p-4 rounded-lg flex flex-col items-center justify-center hover:bg-pink-200 transition duration-300">
            <span className="text-4xl mb-2">{category.emoji}</span>
            <span className="text-xl">{category.name}</span>
          </a>
        </Link>
      ))}
    </div>
  );
};

export default CategorySection;
