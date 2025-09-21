import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { Product } from '../types';

// Component to edit the hero image
const HeroImageEditor: React.FC = () => {
  const { state, dispatch } = useProducts();
  const [newImageUrl, setNewImageUrl] = useState<string>(state.heroImageUrl);
  const [isSaved, setIsSaved] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
       const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setNewImageUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    dispatch({ type: 'UPDATE_HERO_IMAGE', payload: newImageUrl });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
     <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-12">
        <h2 className="text-2xl font-bold text-[#0C3B2E] mb-4">Homepage Banner Image</h2>
        <img src={newImageUrl} alt="Homepage Banner Preview" className="w-full h-48 object-cover rounded-md mb-4" />
        <div className="space-y-4">
             <div>
                <label className="block text-sm font-medium text-gray-700">Change Image</label>
                <input type="file" accept="image/*" onChange={handleImageChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-50 file:text-[#D4AF37] hover:file:bg-yellow-100" />
            </div>
            <button onClick={handleSave} className="w-full bg-[#D4AF37] text-white py-2 px-4 rounded-md font-semibold hover:bg-yellow-600 transition-colors">
                Save Banner Image
            </button>
            {isSaved && <p className="text-center text-green-600 font-semibold mt-2">Banner saved!</p>}
        </div>
    </div>
  )
}

// A single editable product card component
const AdminProductEditor: React.FC<{ product: Product }> = ({ product }) => {
  const { dispatch } = useProducts();
  const [editedProduct, setEditedProduct] = useState<Product>(product);
  const [isSaved, setIsSaved] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditedProduct(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEditedProduct(prev => ({ ...prev, imageUrl: event.target!.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: editedProduct });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000); // Hide message after 2 seconds
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <img src={editedProduct.imageUrl} alt={editedProduct.name} className="w-full h-48 object-cover rounded-md mb-4" />
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-50 file:text-[#D4AF37] hover:file:bg-yellow-100" />
        </div>
        <div>
          <label htmlFor={`name-${product.id}`} className="block text-sm font-medium text-gray-500">Product Name</label>
          <input type="text" id={`name-${product.id}`} value={editedProduct.name} disabled className="mt-1 block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm" />
        </div>
        <div>
          <label htmlFor={`price-${product.id}`} className="block text-sm font-medium text-gray-700">Price (NGN)</label>
          <input type="number" id={`price-${product.id}`} name="price" value={editedProduct.price} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
        </div>
        <div>
          <label htmlFor={`description-${product.id}`} className="block text-sm font-medium text-gray-700">Description</label>
          <textarea id={`description-${product.id}`} name="description" value={editedProduct.description} onChange={handleInputChange} rows={4} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#D4AF37] focus:border-[#D4AF37]"></textarea>
        </div>
        <button onClick={handleSave} className="w-full bg-[#0C3B2E] text-white py-2 px-4 rounded-md font-semibold hover:bg-opacity-90 transition-colors">
          Save Changes
        </button>
        {isSaved && <p className="text-center text-green-600 font-semibold mt-2">Product saved!</p>}
      </div>
    </div>
  );
};


const AdminPage: React.FC = () => {
  const { state, dispatch } = useProducts();
  const { products, error } = state;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[#0C3B2E] tracking-tight">Admin Dashboard</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Edit the homepage banner and product details here. All changes are saved automatically to your browser's local storage.
          </p>
        </header>

        {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md mb-8" role="alert">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-bold">Save Failed</p>
                        <p>{error}</p>
                    </div>
                    <button 
                        onClick={() => dispatch({ type: 'SET_ERROR', payload: null })}
                        className="text-red-500 hover:text-red-700 font-bold text-2xl px-2"
                        aria-label="Dismiss"
                    >
                        &times;
                    </button>
                </div>
            </div>
        )}
        
        <HeroImageEditor />

        <h2 className="text-3xl font-bold text-center text-[#0C3B2E] mb-12 mt-16">Product Management</h2>
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <AdminProductEditor key={product.id} product={product} />
          ))}
        </main>
      </div>
    </div>
  );
};

export default AdminPage;