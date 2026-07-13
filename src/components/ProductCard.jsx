import React from 'react';
import { useFirestore } from '../context/FirestoreContext';
import { formatUSD } from '../utils/currency';

const ProductCard = ({ product }) => {
  const { addToCart } = useFirestore();
  
  const price = typeof product.price === 'string' ? parseFloat(product.price) : (product.price || 0);
  const rating = typeof product.rating === 'string' ? parseFloat(product.rating) : (product.rating || 4);

  const getBadgeClass = (badge) => {
    switch(badge) {
      case 'HOT': return 'bg-red-500 text-white';
      case 'NEW': return 'bg-[#00d4ff] text-[#0a0a0f]';
      case 'SALE': return 'bg-yellow-400 text-[#0a0a0f]';
      default: return 'bg-[#00d4ff] text-[#0a0a0f]';
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const full = Math.floor(rating);
    const half = rating % 1 !== 0;
    
    for (let i = 0; i < full; i++) {
      stars.push(<i key={i} className="fas fa-star text-yellow-400 text-xs"></i>);
    }
    if (half) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-yellow-400 text-xs"></i>);
    }
    const empty = 5 - Math.ceil(rating);
    for (let i = 0; i < empty; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star text-yellow-400 text-xs"></i>);
    }
    return stars;
  };

  return (
    <div className="bg-[#1a1a2e] border border-[#2a2a4e] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-[#00d4ff] hover:shadow-lg hover:shadow-[#00d4ff]/10 group">
      {product.badge && (
        <div className={`absolute top-3 left-3 px-3 py-1 text-[10px] font-bold tracking-[1px] z-10 rounded-full ${getBadgeClass(product.badge)}`}>
          {product.badge}
        </div>
      )}

      <div className="relative overflow-hidden h-[280px] bg-[#0a0a0f]">
        <img 
          src={product.image || '/images/placeholder.jpg'} 
          alt={product.name || 'Product'} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
      </div>

      <div className="p-4">
        <h4 className="text-white text-sm font-display mb-1 hover:text-[#00d4ff] transition-colors cursor-pointer">
          {product.name || 'Product Name'}
        </h4>
        
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-400 text-[10px] tracking-[1px]">{product.category?.toUpperCase() || 'GENERAL'}</span>
          <div className="flex items-center gap-1">
            {renderStars(rating)}
            <span className="text-gray-400 text-[10px] ml-1">({rating.toFixed(1)})</span>
          </div>
        </div>

        <div className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[#00d4ff] text-lg font-bold">{formatUSD(price)}</span>
            {product.oldPrice && (
              <span className="text-gray-500 text-xs line-through">{formatUSD(product.oldPrice)}</span>
            )}
          </div>
        </div>

        <button 
          onClick={() => addToCart(product)}
          className="w-full py-2.5 bg-transparent border-2 border-[#00d4ff] text-[#00d4ff] text-xs font-bold tracking-[1px] rounded-lg transition-all duration-300 hover:bg-[#00d4ff] hover:text-[#0a0a0f]"
        >
          <i className="fas fa-shopping-cart mr-2"></i> ADD TO CART
        </button>
      </div>
    </div>
  );
};

export default ProductCard;