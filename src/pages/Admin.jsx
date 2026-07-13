import React, { useState } from 'react';
import { useFirestore } from '../context/FirestoreContext';

const Admin = () => {
  const { addProduct } = useFirestore();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const products = [
    { name: "RED PRINTED T-SHIRT", price: 50, oldPrice: 75, image: "/images/product-1.jpg", rating: 4.5, category: "streetwear", badge: "HOT" },
    { name: "BLACK RUNNING SHOES", price: 40, image: "/images/product-2.jpg", rating: 4.0, category: "footwear" },
    { name: "BLUE JOGGER PANTS", price: 45, oldPrice: 65, image: "/images/product-3.jpg", rating: 5.0, category: "bottoms", badge: "SALE" },
    { name: "BLUE PRINTED T-SHIRT", price: 55, image: "/images/product-4.jpg", rating: 4.3, category: "streetwear", badge: "NEW" },
    { name: "GREY SPORTS SHOES", price: 50, image: "/images/product-5.jpg", rating: 4.0, category: "footwear" },
    { name: "BLACK TRACK PANTS", price: 40, image: "/images/product-6.jpg", rating: 3.5, category: "bottoms" },
    { name: "WHITE SPORTS SOCKS", price: 45, image: "/images/product-7.jpg", rating: 4.5, category: "accessories" },
    { name: "SPORTS WATCH", price: 55, image: "/images/product-8.jpg", rating: 4.0, category: "accessories" },
    { name: "BLACK SMART BAND", price: 50, image: "/images/product-9.jpg", rating: 4.0, category: "accessories" },
    { name: "RED SMART BAND", price: 40, image: "/images/product-10.jpg", rating: 3.5, category: "accessories" },
    { name: "GREY RUNNING SHOES", price: 45, oldPrice: 65, image: "/images/product-11.jpg", rating: 4.5, category: "footwear", badge: "SALE" },
    { name: "NIKE SHOES", price: 55, image: "/images/product-12.jpg", rating: 4.0, category: "footwear" }
  ];

  const handleAddProducts = async () => {
    setLoading(true);
    setMessage('Adding products...');
    
    let count = 0;
    for (const product of products) {
      await addProduct(product);
      count++;
      setMessage(`Added ${count}/${products.length} products`);
    }
    
    setLoading(false);
    setMessage(`✅ ${count} products added successfully!`);
  };

  return (
    <div className="min-h-screen bg-darker flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gray p-8 border-2 border-primary">
        <h2 className="text-light text-3xl font-display mb-2">Admin Panel</h2>
        <p className="text-text text-sm mb-6">Add products to Firestore database</p>
        
        {message && (
          <div className={`bg-darker border p-4 mb-6 text-sm ${
            message.includes('✅') ? 'border-green-500 text-green-400' : 'border-primary text-text'
          }`}>
            {message}
          </div>
        )}
        
        <button 
          onClick={handleAddProducts}
          disabled={loading}
          className="btn-primary w-full justify-center"
        >
          {loading ? '⏳ Adding Products...' : '🚀 Add All Products (12 items)'}
        </button>
      </div>
    </div>
  );
};

export default Admin;