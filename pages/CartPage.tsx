
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

const CartPage: React.FC = () => {
  const { state, dispatch } = useCart();
  const { items } = state;

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  };
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
  }

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="bg-gray-100 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#0C3B2E] mb-8">Your Shopping Cart</h1>
        {items.length === 0 ? (
          <div className="text-center bg-white p-12 rounded-lg shadow-md">
            <p className="text-xl text-gray-600 mb-6">Your cart is empty.</p>
            <Link
              to="/products"
              className="bg-[#D4AF37] text-white py-3 px-8 rounded-md font-semibold hover:bg-yellow-600 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
              <ul className="divide-y divide-gray-200">
                {items.map(item => (
                  <li key={item.id} className="flex items-center py-6">
                    <img src={item.imageUrl} alt={item.name} className="h-24 w-24 rounded-md object-cover mr-6"/>
                    <div className="flex-grow">
                      <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-gray-500">{formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center mx-6">
                      <input 
                        type="number" 
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                        className="w-16 text-center border-gray-300 rounded-md"
                        min="1"
                      />
                    </div>
                    <p className="w-24 text-right font-semibold">{formatPrice(item.price * item.quantity)}</p>
                     <button onClick={() => removeItem(item.id)} className="ml-6 text-red-500 hover:text-red-700">
                        &times;
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md h-fit">
              <h2 className="text-xl font-semibold mb-4 border-b pb-4">Order Summary</h2>
              <div className="flex justify-between mb-2 text-lg">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-sm text-gray-500 mb-6">Shipping and taxes calculated at checkout.</p>
              <Link
                to="/checkout"
                className="w-full block text-center bg-[#0C3B2E] text-white py-3 px-4 rounded-md font-semibold hover:bg-opacity-90 transition-colors"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
