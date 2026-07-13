import React, { useState } from 'react';
import { useFirestore } from '../context/FirestoreContext';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const CheckoutModal = ({ isOpen, onClose, total }) => {
  const { placeOrder } = useFirestore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Card number formatting
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (formattedValue.length > 19) formattedValue = formattedValue.slice(0, 19);
    }

    // Expiry formatting
    if (name === 'expiry') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
      }
      if (formattedValue.length > 5) formattedValue = formattedValue.slice(0, 5);
    }

    // CVV formatting
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setFormData({ ...formData, [name]: formattedValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.cardNumber || !formData.cardName || !formData.expiry || !formData.cvv) {
      toast.error('Please fill all card details');
      return;
    }

    setLoading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const orderData = {
      items: [],
      total: total,
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'USA'
      },
      paymentMethod: 'card',
      cardLast4: formData.cardNumber.slice(-4)
    };

    const result = await placeOrder(orderData);
    
    setLoading(false);
    
    if (result.success) {
      toast.success('Payment successful! Order placed.');
      onClose();
    } else {
      toast.error('Payment failed. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray max-w-md w-full border-2 border-primary p-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-light text-xl font-display">Checkout</h2>
          <button onClick={onClose} className="text-light text-2xl hover:text-primary transition-colors">
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Card Preview */}
        <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary p-6 rounded-lg mb-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-text text-xs tracking-[1px]">CARD NUMBER</p>
              <p className="text-light text-lg font-mono tracking-wider">
                {formData.cardNumber || '•••• •••• •••• ••••'}
              </p>
            </div>
            <div className="text-2xl">
              <i className="fas fa-credit-card text-primary"></i>
            </div>
          </div>
          <div className="flex justify-between mt-4">
            <div>
              <p className="text-text text-xs tracking-[1px]">CARDHOLDER</p>
              <p className="text-light text-sm">{formData.cardName || 'YOUR NAME'}</p>
            </div>
            <div>
              <p className="text-text text-xs tracking-[1px]">EXPIRY</p>
              <p className="text-light text-sm">{formData.expiry || 'MM/YY'}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-text text-sm mb-1">Card Number</label>
            <input
              type="text"
              name="cardNumber"
              placeholder="1234 5678 9012 3456"
              className="w-full bg-darker border-2 border-gray-light p-3 text-light outline-none focus:border-primary transition-colors"
              value={formData.cardNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block text-text text-sm mb-1">Cardholder Name</label>
            <input
              type="text"
              name="cardName"
              placeholder="John Doe"
              className="w-full bg-darker border-2 border-gray-light p-3 text-light outline-none focus:border-primary transition-colors"
              value={formData.cardName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-text text-sm mb-1">Expiry Date</label>
              <input
                type="text"
                name="expiry"
                placeholder="MM/YY"
                className="w-full bg-darker border-2 border-gray-light p-3 text-light outline-none focus:border-primary transition-colors"
                value={formData.expiry}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-text text-sm mb-1">CVV</label>
              <input
                type="password"
                name="cvv"
                placeholder="•••"
                className="w-full bg-darker border-2 border-gray-light p-3 text-light outline-none focus:border-primary transition-colors"
                value={formData.cvv}
                onChange={handleChange}
                maxLength="4"
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-text text-sm border-t border-gray-light pt-4 mt-4">
            <i className="fas fa-lock text-primary"></i>
            <span>Your payment is secure and encrypted</span>
          </div>

          <div className="border-t border-gray-light pt-4 mt-4">
            <div className="flex justify-between text-light text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⏳</span> Processing...
              </span>
            ) : (
              <span>Pay ${total.toFixed(2)}</span>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default CheckoutModal;