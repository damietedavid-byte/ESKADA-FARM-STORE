import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import CategoryPreview from '../components/CategoryPreview';

const HomePage: React.FC = () => {
  const { state } = useProducts();
  const { products, heroImageUrl } = state;
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-[#F5F0E6]">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center text-white" style={{ backgroundImage: `url('${heroImageUrl}')` }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 tracking-wide">
            From Our Farms to Your Table
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Experience the freshness of Nigeria's finest produce. Eskada delivers premium catfish, palm oil, fruits, and vegetables right from Port Harcourt.
          </p>
          <Link
            to="/products"
            className="bg-[#D4AF37] text-white py-3 px-8 rounded-md text-lg font-semibold hover:bg-yellow-600 transition-transform transform hover:scale-105 duration-300"
          >
            Shop Now
          </Link>
        </div>
      </section>

      <CategoryPreview />

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#0C3B2E] mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* About Eskada Snippet */}
      <section className="py-20 bg-[#0C3B2E] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4 text-[#D4AF37]">Rooted in Quality, Growing for You</h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-200 mb-8">
                Eskada is more than just a business; it's a commitment to our community in Port Harcourt and our nation. We blend traditional farming wisdom with modern practices to bring you products of unparalleled quality and freshness.
            </p>
            <Link
                to="/about"
                className="border-2 border-[#D4AF37] text-[#D4AF37] py-2 px-6 rounded-md text-md font-semibold hover:bg-[#D4AF37] hover:text-white transition-colors duration-300"
            >
                Learn Our Story
            </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;