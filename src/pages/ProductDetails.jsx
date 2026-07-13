import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFirestore } from '../context/FirestoreContext';

const ProductDetails = () => {
  const { id } = useParams();
  const { allProducts } = useFirestore();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const found = allProducts.find(p => p.id === id);
    setProduct(found || null);
  }, [id, allProducts]);

  if (!product) {
    return (
      <section className="py-20 min-h-[60vh] text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-light text-2xl">Product not found</h2>
          <Link to="/products" className="btn-primary mt-5 inline-block">BACK TO PRODUCTS</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 min-h-[80vh]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <img src={product.image} alt={product.name} className="w-full border-2 border-primary" />
          </div>

          <div>
            <h1 className="text-light text-3xl md:text-4xl font-display mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-primary text-3xl font-bold">${product.price.toFixed(2)}</span>
              {product.oldPrice && <span className="text-text text-xl line-through opacity-70">${product.oldPrice.toFixed(2)}</span>}
            </div>
            <p className="text-text mb-8">Premium quality product with industrial design.</p>
            <button className="btn-primary">ADD TO CART</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;