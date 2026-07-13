import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';

const products = [
  { id: 1, name: "RED PRINTED T-SHIRT", price: 50, oldPrice: 75, image: "/images/product-1.jpg", rating: 4.5, category: "streetwear", badge: "HOT" },
  { id: 2, name: "BLACK RUNNING SHOES", price: 40, image: "/images/product-2.jpg", rating: 4.0, category: "footwear" },
  { id: 3, name: "BLUE JOGGER PANTS", price: 45, oldPrice: 65, image: "/images/product-3.jpg", rating: 5.0, category: "bottoms", badge: "SALE" },
  { id: 4, name: "BLUE PRINTED T-SHIRT", price: 55, image: "/images/product-4.jpg", rating: 4.3, category: "streetwear", badge: "NEW" }
];

const FeaturedProducts = () => {
  return (
    <section className="py-20" id="products">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title"><span className="title-bracket">[</span>FEATURED<span className="title-bracket">]</span></h2>
          <p className="section-subtitle">ENGINEERED GEAR</p>
          <div className="section-line"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/products" className="inline-flex items-center gap-4 text-light text-xl hover:text-primary transition-colors">
            VIEW ALL PRODUCTS <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;