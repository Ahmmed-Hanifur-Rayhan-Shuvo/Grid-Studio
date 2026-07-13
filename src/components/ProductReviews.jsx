import React, { useState } from 'react';
import toast from 'react-hot-toast';

const ProductReviews = ({ productId }) => {
  const [reviews, setReviews] = useState([
    { id: 1, name: 'John D.', rating: 5, comment: 'Amazing quality! Highly recommend.', date: '2024-01-15' },
    { id: 2, name: 'Sarah M.', rating: 4, comment: 'Great product, fast shipping.', date: '2024-01-10' }
  ]);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!newReview.name || !newReview.comment) {
      toast.error('Please fill all fields');
      return;
    }

    const review = {
      id: reviews.length + 1,
      ...newReview,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews([review, ...reviews]);
    setNewReview({ name: '', rating: 5, comment: '' });
    toast.success('Review added!');
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i key={i} className={`${i < rating ? 'fas' : 'far'} fa-star text-yellow-400 text-xs`}></i>
    ));
  };

  return (
    <div className="mt-8">
      <h3 className="text-light text-xl font-display mb-4">Reviews ({reviews.length})</h3>

      {/* Reviews List */}
      <div className="space-y-4 mb-6">
        {reviews.map((review) => (
          <div key={review.id} className="bg-darker border border-gray-light p-4">
            <div className="flex justify-between items-center mb-2">
              <div>
                <span className="text-light font-bold">{review.name}</span>
                <div className="text-yellow-400 text-xs">
                  {renderStars(review.rating)}
                </div>
              </div>
              <span className="text-text text-xs">{review.date}</span>
            </div>
            <p className="text-text text-sm">{review.comment}</p>
          </div>
        ))}
      </div>

      {/* Add Review */}
      <form onSubmit={handleSubmit} className="bg-gray border border-gray-light p-4">
        <h4 className="text-light text-sm font-bold mb-3">Write a Review</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Your Name"
            className="bg-darker border-2 border-gray-light p-2.5 text-light outline-none focus:border-primary"
            value={newReview.name}
            onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
            required
          />
          <div className="flex items-center gap-2">
            <span className="text-text text-sm">Rating:</span>
            <select
              className="bg-darker border-2 border-gray-light p-2.5 text-light outline-none focus:border-primary"
              value={newReview.rating}
              onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
            >
              {[5,4,3,2,1].map((num) => (
                <option key={num} value={num}>{num} Stars</option>
              ))}
            </select>
          </div>
        </div>
        
        <textarea
          placeholder="Your Review"
          className="w-full bg-darker border-2 border-gray-light p-2.5 text-light outline-none focus:border-primary mt-3"
          rows="3"
          value={newReview.comment}
          onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
          required
        />
        
        <button type="submit" className="btn-primary mt-3">
          SUBMIT REVIEW
        </button>
      </form>
    </div>
  );
};

export default ProductReviews;