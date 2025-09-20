
import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { Link, useNavigate } from 'react-router-dom';

const CheckoutPage: React.FC = () => {
  const { state, dispatch } = useCart();
  const { items } = state;
  const navigate = useNavigate();
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 5000; // Flat rate shipping
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate order placement
    console.log("Order placed!");
    setIsOrderPlaced(true);
    dispatch({ type: 'CLEAR_CART' });
    setTimeout(() => {
        navigate('/');
    }, 5000);
  };
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
  }

  if (isOrderPlaced) {
    return (
       <div className="bg-white min-h-screen flex items-center justify-center">
            <div className="text-center p-12">
                <h1 className="text-3xl font-bold text-[#0C3B2E] mb-4">Thank You For Your Order!</h1>
                <p className="text-lg text-gray-700 mb-6">Your order has been placed successfully. A confirmation email has been sent.</p>
                <p className="text-gray-500">You will be redirected to the homepage shortly.</p>
            </div>
       </div>
    );
  }

  if (items.length === 0 && !isOrderPlaced) {
      return (
          <div className="bg-white min-h-screen flex items-center justify-center">
                <div className="text-center p-12">
                    <h1 className="text-2xl font-bold text-[#0C3B2E] mb-4">Your cart is empty.</h1>
                    <p className="text-lg text-gray-700 mb-6">You can't proceed to checkout without any items.</p>
                    <Link to="/products" className="bg-[#D4AF37] text-white py-3 px-8 rounded-md font-semibold hover:bg-yellow-600 transition-colors">
                        Return to Shop
                    </Link>
                </div>
          </div>
      )
  }

  return (
    <div className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center text-[#0C3B2E] mb-8">Secure Checkout</h1>
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-6">Shipping Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Address</label>
                <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">City</label>
                <input type="text" required defaultValue="Port Harcourt" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
              </div>
               <div>
                <label className="block text-sm font-medium text-gray-700">State</label>
                <input type="text" required defaultValue="Rivers" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
              </div>
               <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input type="tel" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
              </div>
            </div>
             <h2 className="text-2xl font-semibold mt-8 mb-6">Payment Information (Simulated)</h2>
             <p className="text-gray-600">This is a simulated checkout. No real payment will be processed.</p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md h-fit">
            <h2 className="text-2xl font-semibold mb-6">Your Order</h2>
            <ul className="divide-y divide-gray-200">
              {items.map(item => (
                <li key={item.id} className="flex justify-between py-3">
                  <span>{item.name} <span className="text-sm text-gray-500">x{item.quantity}</span></span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t pt-6 space-y-3">
                <div className="flex justify-between text-lg">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                </div>
                 <div className="flex justify-between text-lg">
                    <span>Shipping</span>
                    <span>{formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-2xl font-bold text-[#0C3B2E]">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                </div>
            </div>
            <button
              type="submit"
              className="w-full mt-8 bg-[#0C3B2E] text-white py-3 rounded-md font-semibold text-lg hover:bg-opacity-90 transition-colors"
            >
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
