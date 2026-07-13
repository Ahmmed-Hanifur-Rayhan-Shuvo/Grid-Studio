import React, { useState } from 'react';

const ProductFilters = ({ onFilter }) => {
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const handleFilter = () => {
    onFilter({ category, priceRange, sortBy });
  };

  return (
    <div className="bg-gray border border-gray-light p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-text text-xs tracking-[1px] mb-2">CATEGORY</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-darker border-2 border-gray-light p-2.5 text-light outline-none focus:border-primary"
          >
            <option value="all">ALL</option>
            <option value="streetwear">STREETWEAR</option>
            <option value="footwear">FOOTWEAR</option>
            <option value="bottoms">BOTTOMS</option>
            <option value="accessories">ACCESSORIES</option>
          </select>
        </div>

        <div>
          <label className="block text-text text-xs tracking-[1px] mb-2">PRICE RANGE</label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full bg-darker border-2 border-gray-light p-2.5 text-light outline-none focus:border-primary"
          >
            <option value="all">ALL PRICES</option>
            <option value="0-25">UNDER $25</option>
            <option value="25-50">$25 - $50</option>
            <option value="50-100">$50 - $100</option>
            <option value="100+">$100+</option>
          </select>
        </div>

        <div>
          <label className="block text-text text-xs tracking-[1px] mb-2">SORT BY</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-darker border-2 border-gray-light p-2.5 text-light outline-none focus:border-primary"
          >
            <option value="default">DEFAULT</option>
            <option value="price-low">PRICE: LOW TO HIGH</option>
            <option value="price-high">PRICE: HIGH TO LOW</option>
            <option value="rating">RATING</option>
            <option value="newest">NEWEST</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={handleFilter}
            className="btn-primary w-full justify-center"
          >
            APPLY FILTERS
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;