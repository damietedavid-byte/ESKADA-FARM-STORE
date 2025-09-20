
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
  }

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white flex flex-col">
      <Link to={`/products/${product.id}`} className="block">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800">
            <Link to={`/products/${product.id}`} className="hover:text-[#0C3B2E]">
             {product.name}
            </Link>
        </h3>
        <p className="text-gray-500 text-sm mt-1 flex-grow">{product.description.substring(0, 60)}...</p>
        <p className="text-xl font-bold text-[#0C3B2E] my-3">{formatPrice(product.price)}</p>
        <button
          onClick={handleAddToCart}
          className="mt-auto w-full bg-[#D4AF37] text-white py-2 px-4 rounded-md hover:bg-yellow-600 transition-colors duration-300 font-semibold"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
