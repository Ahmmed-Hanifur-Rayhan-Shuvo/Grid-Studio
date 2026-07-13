import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFirestore } from '../context/FirestoreContext';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const Products = () => {
  const { allProducts, loadProducts } = useFirestore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadProducts();
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="pt-32 pb-20 min-h-[80vh] bg-[#0a0a0f]">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ff3366]">
              ALL PRODUCTS
            </span>
          </h2>
          <p className="text-gray-400 text-sm tracking-[3px] mt-2">ENGINEERED GEAR</p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {loading ? (
          <div className="text-center text-gray-400 py-20">
            <div className="inline-block animate-spin text-[#00d4ff] text-4xl">⏳</div>
            <p className="mt-4">Loading products...</p>
          </div>
        ) : allProducts.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            <div className="text-5xl text-[#00d4ff]/30 mb-4">📦</div>
            <p className="text-xl mb-4">No products found</p>
            <Link to="/admin" className="inline-block px-6 py-3 bg-[#00d4ff] text-[#0a0a0f] font-bold rounded-lg hover:shadow-lg hover:shadow-[#00d4ff]/30 transition-all">
              Go to Admin
            </Link>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {allProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Products;