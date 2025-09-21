
import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { Category } from '../types';
import ProductCard from '../components/ProductCard';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ProductsPage: React.FC = () => {
  const { state } = useProducts();
  const { products } = state;
  const query = useQuery();
  const initialCategory = query.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  const categories = ['All', ...Object.values(Category)];

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') {
      return products;
    }
    return products.filter(product => product.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[#0C3B2E] tracking-tight">Our Collection</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Browse our wide range of fresh produce, farm products, and professional services.
          </p>
        </header>

        <aside className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors duration-300 ${
                  activeCategory === category
                    ? 'bg-[#0C3B2E] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </aside>

        <main>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
             <div className="text-center py-16">
                <p className="text-xl text-gray-500">No products found in this category.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;
