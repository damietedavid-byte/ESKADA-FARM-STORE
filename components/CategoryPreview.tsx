import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';

const CategoryPreview: React.FC = () => {
  const { state } = useProducts();
  const { categoryPreviews } = state;

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-[#0C3B2E] mb-12">Our Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {(categoryPreviews || []).map((category) => (
            <Link key={category.name} to={`/products?category=${encodeURIComponent(category.name)}`} className="group block">
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img src={category.imageUrl} alt={category.name} className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <h3 className="text-2xl font-semibold text-white tracking-wider">{category.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryPreview;