import React, { useState, useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';
import { Product, CategoryPreviewData, Category } from '../types';

const AdminPage: React.FC = () => {
  const { state, setState, saveState, resetState } = useProducts();
  const [heroImage, setHeroImage] = useState(state.heroImageUrl);
  const [products, setProducts] = useState<Product[]>(state.products);
  const [categoryPreviews, setCategoryPreviews] = useState<CategoryPreviewData[]>(state.categoryPreviews);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setHeroImage(state.heroImageUrl);
    setProducts(state.products);
    setCategoryPreviews(state.categoryPreviews);
  }, [state]);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
  };

  const handleHeroImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        try {
            const base64 = await fileToBase64(e.target.files[0]);
            setHeroImage(base64);
        } catch (error) {
            console.error("Error converting file to base64", error);
        }
    }
  };
  
  const handleCategoryPreviewChange = async (name: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        try {
            const base64 = await fileToBase64(e.target.files[0]);
            setCategoryPreviews(categoryPreviews.map(cp => cp.name === name ? { ...cp, imageUrl: base64 } : cp));
        } catch (error) {
            console.error("Error converting file to base64", error);
        }
    }
  }

  const handleProductImageChange = async (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
     if (e.target.files && e.target.files[0]) {
        try {
            const base64 = await fileToBase64(e.target.files[0]);
            setProducts(products.map(p => p.id === id ? { ...p, imageUrl: base64 } : p));
        } catch (error) {
            console.error("Error converting file to base64", error);
        }
    }
  }

  const handleProductChange = (id: string, field: keyof Product, value: any) => {
    setProducts(products.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleSave = () => {
    setState({
      heroImageUrl: heroImage,
      products: products,
      categoryPreviews: categoryPreviews
    });
    saveState();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all content to defaults? This cannot be undone.')) {
      resetState();
    }
  };
  
  const fileInputStyles = "w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#0C3B2E] file:text-white hover:file:bg-opacity-80 transition-colors cursor-pointer";

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Sticky Action Bar */}
      <div className="sticky top-[80px] bg-white/80 backdrop-blur-md shadow-lg z-40 py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-[#0C3B2E]">Admin Control Panel</h1>
            <div className="flex items-center gap-4">
                {isSaved && <span className="text-green-600 font-semibold">Changes saved!</span>}
                <button onClick={handleSave} className="bg-[#D4AF37] text-white py-2 px-6 rounded-md font-semibold hover:bg-yellow-600 transition-colors">
                    Save All Changes
                </button>
                <button onClick={handleReset} className="bg-red-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-red-700 transition-colors">
                    Reset to Defaults
                </button>
            </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-12">
          {/* Hero Image Section */}
          <section className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-[#0C3B2E]">Hero Image</h2>
            <div className="flex items-end gap-4">
              <img src={heroImage} alt="Hero preview" className="w-48 h-24 object-cover rounded-md border" />
              <div className="flex-grow">
                <label className="block text-sm font-medium text-gray-700">Upload Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleHeroImageChange}
                  className={`mt-1 block ${fileInputStyles}`}
                />
              </div>
            </div>
          </section>

          {/* Our Products Section */}
          <section className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-[#0C3B2E]">"Our Products" Section Images</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categoryPreviews.map((preview) => (
                    <div key={preview.name} className="space-y-2">
                         <label className="block text-sm font-medium text-gray-700">{preview.name}</label>
                         <img src={preview.imageUrl} alt={`${preview.name} preview`} className="w-full h-32 object-cover rounded-md border" />
                         <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleCategoryPreviewChange(preview.name, e)}
                            className={fileInputStyles}
                         />
                    </div>
                ))}
            </div>
          </section>

          {/* All Products Section */}
          <section className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-[#0C3B2E]">All Products</h2>
            <div className="space-y-6">
              {products.map(product => (
                <div key={product.id} className="grid grid-cols-1 md:grid-cols-6 gap-4 border-t pt-4">
                  <img src={product.imageUrl} alt={product.name} className="md:col-span-1 w-full h-24 object-cover rounded-md" />
                  <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600">Name</label>
                      <input type="text" value={product.name} onChange={(e) => handleProductChange(product.id, 'name', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm p-2" />
                    </div>
                     <div>
                      <label className="block text-xs font-medium text-gray-600">Price (NGN)</label>
                      <input type="number" value={product.price} onChange={(e) => handleProductChange(product.id, 'price', Number(e.target.value))} className="w-full border-gray-300 rounded-md shadow-sm text-sm p-2" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600">Stock</label>
                      <input type="number" value={product.stock} onChange={(e) => handleProductChange(product.id, 'stock', Number(e.target.value))} className="w-full border-gray-300 rounded-md shadow-sm text-sm p-2" />
                    </div>
                    <div className="sm:col-span-2 md:col-span-1">
                      <label className="block text-xs font-medium text-gray-600">Category</label>
                      <select value={product.category} onChange={(e) => handleProductChange(product.id, 'category', e.target.value as Category)} className="w-full border-gray-300 rounded-md shadow-sm text-sm p-2">
                        {Object.values(Category).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                     <div className="sm:col-span-2 md:col-span-4">
                      <label className="block text-xs font-medium text-gray-600">Image</label>
                      <input 
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleProductImageChange(product.id, e)}
                        className={fileInputStyles}
                      />
                    </div>
                    <div className="sm:col-span-2 md:col-span-4">
                      <label className="block text-xs font-medium text-gray-600">Description</label>
                      <textarea value={product.description} onChange={(e) => handleProductChange(product.id, 'description', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm p-2" rows={2}></textarea>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
