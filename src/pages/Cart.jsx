import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useFirestore } from '../context/FirestoreContext';
import { motion } from 'framer-motion';
import { formatUSD } from '../utils/currency';

const Cart = () => {
  const { cartItems, cartTotal, removeFromCart, updateCartQuantity, clearCart, currentUser } = useFirestore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!currentUser) {
    return (
      <section className="pt-32 pb-20 min-h-[80vh] bg-[#0a0a0f]">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-[#1a1a2e] border border-[#2a2a4e] p-8 max-w-2xl mx-auto rounded-xl">
            <div className="text-6xl text-gray-600 mb-4"><i className="fas fa-user-lock"></i></div>
            <h3 className="text-white text-2xl mb-4">Please Login First</h3>
            <Link to="/account" className="inline-block px-6 py-3 bg-[#00d4ff] text-[#0a0a0f] font-bold rounded-lg">LOGIN NOW</Link>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="pt-32 pb-20 min-h-[80vh] bg-[#0a0a0f]">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-[#1a1a2e] border border-[#2a2a4e] p-8 max-w-2xl mx-auto rounded-xl">
            <div className="text-6xl text-gray-600 mb-4"><i className="fas fa-shopping-cart"></i></div>
            <h3 className="text-white text-2xl mb-4">Your Cart is Empty</h3>
            <Link to="/products" className="inline-block px-6 py-3 bg-[#00d4ff] text-[#0a0a0f] font-bold rounded-lg">SHOP NOW</Link>
          </div>
        </div>
      </section>
    );
  }

  const tax = cartTotal * 0.05;
  const total = cartTotal + tax;

  return (
    <section className="pt-32 pb-20 min-h-[80vh] bg-[#0a0a0f]">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ff3366]">SHOPPING CART</span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-[#1a1a2e] border border-[#2a2a4e] rounded-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-[#0a0a0f]">
                  <tr>
                    <th className="text-left px-4 py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold">PRODUCT</th>
                    <th className="text-center px-4 py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold">QUANTITY</th>
                    <th className="text-right px-4 py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold">SUBTOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.productId} className="border-t border-[#2a2a4e]">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-4">
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border border-[#2a2a4e]" />
                          <div>
                            <h4 className="text-white text-sm font-display">{item.name}</h4>
                            <p className="text-[#00d4ff] text-sm font-bold">{formatUSD(item.price)}</p>
                            <button onClick={() => removeFromCart(item.productId)} className="text-red-500 text-xs hover:text-red-400 transition-colors">
                              <i className="fas fa-trash"></i> Remove
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => updateCartQuantity(item.productId, item.quantity - 1)} className="w-8 h-8 bg-[#0a0a0f] border border-[#2a2a4e] text-white hover:border-[#00d4ff] rounded-lg transition-colors">-</button>
                          <span className="text-white w-8 text-center">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.productId, item.quantity + 1)} className="w-8 h-8 bg-[#0a0a0f] border border-[#2a2a4e] text-white hover:border-[#00d4ff] rounded-lg transition-colors">+</button>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right text-[#00d4ff] font-bold">{formatUSD(item.price * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-between mt-4">
              <button onClick={clearCart} className="text-red-500 text-sm hover:text-red-400 transition-colors"><i className="fas fa-trash"></i> Clear Cart</button>
              <Link to="/products" className="text-[#00d4ff] text-sm hover:underline"><i className="fas fa-arrow-left"></i> Continue Shopping</Link>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="bg-[#1a1a2e] border border-[#2a2a4e] p-6 rounded-xl">
              <h3 className="text-white text-xl font-display mb-6 pb-4 border-b border-[#2a2a4e]">ORDER SUMMARY</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-300"><span>Subtotal</span><span className="font-bold">{formatUSD(cartTotal)}</span></div>
                <div className="flex justify-between text-gray-300"><span>Shipping</span><span className="text-green-500">FREE</span></div>
                <div className="flex justify-between text-gray-300"><span>Tax (5%)</span><span>{formatUSD(tax)}</span></div>
                <div className="flex justify-between text-white text-xl font-bold pt-4 border-t border-[#2a2a4e]"><span>TOTAL</span><span className="text-[#00d4ff]">{formatUSD(total)}</span></div>
              </div>
              <button className="w-full mt-6 py-3 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] text-white font-bold rounded-lg hover:shadow-lg hover:shadow-[#00d4ff]/30 transition-all">PROCEED TO CHECKOUT</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;