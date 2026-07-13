import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Please enter your email');
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
    toast.success('Subscribed successfully!');
    setEmail('');
  };

  return (
    <div className="bg-gray border-2 border-primary p-8 text-center">
      <h3 className="text-light text-2xl font-display mb-2">JOIN THE GRID</h3>
      <p className="text-text text-sm mb-6">Subscribe to get exclusive offers and updates</p>
      
      <form onSubmit={handleSubmit} className="flex max-w-md mx-auto">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-1 bg-darker border-2 border-gray-light p-3 text-light outline-none focus:border-primary"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-dark px-6 font-bold hover:bg-transparent hover:border-2 hover:border-primary hover:text-primary transition-all"
        >
          {loading ? '...' : 'SUBSCRIBE'}
        </button>
      </form>
    </div>
  );
};

export default Newsletter;