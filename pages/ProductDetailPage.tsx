
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state } = useProducts();
  const { products } = state;
  
  const product = products.find(p => p.id === id);
  const { dispatch } = useCart();
  
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0,3);

  if (!product) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/products" className="text-[#D4AF37] hover:underline mt-4 inline-block">Back to Products</Link>
      </div>
    );
  }
  
  const handleAddToCart = () => {
    // We need to pass a clean product object without the 'quantity' property if it exists
    const { quantity, ...productToAdd } = product as any;
    dispatch({ type: 'ADD_ITEM', payload: productToAdd });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
  }

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full rounded-lg shadow-lg object-cover"
            />
          </div>
          <div>
            <span className="text-sm font-semibold text-gray-500 uppercase">{product.category}</span>
            <h1 className="text-4xl font-bold text-[#0C3B2E] mt-2 mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-[#0C3B2E] mb-6">{formatPrice(product.price)}</p>
            <p className="text-gray-700 leading-relaxed mb-8">{product.description}</p>
            <button
              onClick={handleAddToCart}
              className="w-full md:w-auto bg-[#D4AF37] text-white py-3 px-12 rounded-md text-lg font-semibold hover:bg-yellow-600 transition-colors duration-300"
            >
              Add to Cart
            </button>
          </div>
        </div>
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-center text-[#0C3B2E] mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map(related => (
                 <Link to={`/products/${related.id}`} key={related.id} className="group block border rounded-lg p-4 hover:shadow-lg transition-shadow">
                    <img src={related.imageUrl} alt={related.name} className="w-full h-40 object-cover rounded-md mb-4"/>
                    <h3 className="font-semibold text-gray-800 group-hover:text-[#0C3B2E]">{related.name}</h3>
                    <p className="font-bold text-[#0C3B2E]">{formatPrice(related.price)}</p>
                 </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
