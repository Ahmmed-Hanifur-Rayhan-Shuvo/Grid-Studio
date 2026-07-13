import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFirestore } from '../context/FirestoreContext';
import { motion } from 'framer-motion';
import { formatUSD } from '../utils/currency';
import { useTheme } from '../context/ThemeContext';

const UserDashboard = () => {
  const { currentUser, cartItems, wishlist, allOrders, getAllOrders } = useFirestore();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/account');
      return;
    }
    loadOrders();
  }, [currentUser]);

  const loadOrders = async () => {
    setLoading(true);
    const result = await getAllOrders();
    if (result.success) {
      const userOrders = result.orders.filter(order => order.userId === currentUser.uid);
      setOrders(userOrders);
    }
    setLoading(false);
  };

  const stats = {
    totalOrders: orders.length,
    totalItems: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    wishlistCount: wishlist.length,
    totalSpent: orders.reduce((sum, order) => sum + (order.total || 0), 0)
  };

  const tabs = [
    { id: 'overview', icon: 'fa-chart-pie', label: 'Overview' },
    { id: 'orders', icon: 'fa-box', label: 'Orders' },
    { id: 'wishlist', icon: 'fa-heart', label: 'Wishlist' },
    { id: 'cart', icon: 'fa-shopping-cart', label: 'Cart' },
    { id: 'profile', icon: 'fa-user', label: 'Profile' }
  ];

  // Text color classes based on theme
  const textPrimary = 'text-[#0a0a0f] dark:text-white';
  const textSecondary = 'text-gray-600 dark:text-gray-300';
  const textMuted = 'text-gray-500 dark:text-gray-400';
  const textLight = 'text-gray-400 dark:text-gray-500';
  const bgCard = 'bg-white dark:bg-[#1a1a2e]';
  const borderColor = 'border-gray-200 dark:border-[#2a2a4e]';

  return (
    <section className={`pt-32 pb-20 min-h-[90vh] bg-gray-50 dark:bg-[#0a0a0f] transition-colors duration-300`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-display ${textPrimary}`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ff3366]">
              {currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User'}'s Studio
            </span>
          </h2>
          <p className={`${textSecondary} text-sm tracking-[3px] mt-2`}>MANAGE YOUR ACCOUNT</p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { icon: 'fa-box', label: 'Total Orders', value: stats.totalOrders, color: 'from-[#00d4ff] to-[#0099ff]' },
            { icon: 'fa-shopping-bag', label: 'Items in Cart', value: stats.totalItems, color: 'from-[#ff3366] to-[#ff6b6b]' },
            { icon: 'fa-heart', label: 'Wishlist', value: stats.wishlistCount, color: 'from-[#ff6b6b] to-[#ee5a24]' },
            { icon: 'fa-money-bill-wave', label: 'Total Spent', value: formatUSD(stats.totalSpent), color: 'from-[#00d4ff] to-[#00ff88]' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className={`${bgCard} ${borderColor} border p-5 rounded-xl shadow-sm dark:shadow-none transition-all`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg shadow-[#00d4ff]/20`}>
                  <i className={`fas ${stat.icon} text-white text-sm`}></i>
                </div>
                <div>
                  <p className={`${textMuted} text-xs tracking-[1px]`}>{stat.label}</p>
                  <p className={`${textPrimary} text-lg font-bold`}>{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm tracking-[1px] transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-gradient-to-r from-[#00d4ff] to-[#ff3366] text-white shadow-lg shadow-[#00d4ff]/30' 
                  : `${bgCard} ${textSecondary} ${borderColor} border hover:border-[#00d4ff] hover:text-[#00d4ff]`
              }`}
            >
              <i className={`fas ${tab.icon} mr-2`}></i>
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${bgCard} ${borderColor} border rounded-2xl p-6 shadow-sm dark:shadow-none transition-colors duration-300`}
        >
          {activeTab === 'overview' && (
            <div>
              <h3 className={`${textPrimary} text-xl font-display mb-3`}>Welcome Back!</h3>
              <p className={`${textSecondary} mb-4`}>
                Here's a quick overview of your activity on GRID//STUDIO.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`bg-gray-50 dark:bg-[#0a0a0f] p-4 rounded-xl border ${borderColor}`}>
                  <p className={`${textMuted} text-sm`}>Recent Orders</p>
                  {orders.length > 0 ? (
                    <p className={`${textPrimary} text-sm`}>
                      {orders.slice(0, 3).map(o => `Order #${o.id?.slice(0, 8)}`).join(', ')}
                    </p>
                  ) : (
                    <p className={`${textLight} text-sm`}>No orders yet</p>
                  )}
                </div>
                <div className={`bg-gray-50 dark:bg-[#0a0a0f] p-4 rounded-xl border ${borderColor}`}>
                  <p className={`${textMuted} text-sm`}>Wishlist Items</p>
                  <p className={`${textPrimary} text-sm`}>{wishlist.length} items saved</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h3 className={`${textPrimary} text-xl font-display mb-4`}>Your Orders</h3>
              {loading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin text-[#00d4ff] text-3xl">⏳</div>
                  <p className={`${textSecondary} mt-2`}>Loading orders...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-5xl text-[#00d4ff]/30 mb-4">📦</div>
                  <p className={`${textSecondary}`}>No orders yet. Start shopping!</p>
                  <Link to="/products" className="btn-primary mt-4 inline-block">Shop Now</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <motion.div
                      key={order.id}
                      whileHover={{ scale: 1.01 }}
                      className={`bg-gray-50 dark:bg-[#0a0a0f] p-4 rounded-xl border ${borderColor} transition-all`}
                    >
                      <div className="flex flex-wrap justify-between items-center">
                        <div>
                          <p className={`${textMuted} text-sm`}>Order #{order.id?.slice(0, 8)}</p>
                          <p className={`${textSecondary} text-sm`}>{order.items?.length || 0} items</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[#00d4ff] font-bold">{formatUSD(order.total || 0)}</p>
                          <span className={`text-xs px-3 py-1 rounded-full ${
                            order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                            order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {order.status || 'pending'}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              <h3 className={`${textPrimary} text-xl font-display mb-4`}>Your Wishlist</h3>
              {wishlist.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-5xl text-[#ff3366]/30 mb-4">💔</div>
                  <p className={`${textSecondary}`}>Your wishlist is empty</p>
                  <Link to="/products" className="btn-primary mt-4 inline-block">Explore Products</Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {wishlist.map((item) => (
                    <motion.div
                      key={item.productId}
                      whileHover={{ scale: 1.03 }}
                      className={`${bgCard} ${borderColor} border p-3 rounded-xl transition-all`}
                    >
                      <img src={item.image} alt={item.name} className="w-full h-32 object-cover rounded-lg mb-2" />
                      <p className={`${textPrimary} text-sm font-medium truncate`}>{item.name}</p>
                      <p className="text-[#ff3366] text-sm font-bold">{formatUSD(item.price || 0)}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'cart' && (
            <div>
              <h3 className={`${textPrimary} text-xl font-display mb-4`}>Your Cart</h3>
              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-5xl text-[#ff3366]/30 mb-4">🛒</div>
                  <p className={`${textSecondary}`}>Your cart is empty</p>
                  <Link to="/products" className="btn-primary mt-4 inline-block">Start Shopping</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.productId} className={`flex items-center justify-between bg-gray-50 dark:bg-[#0a0a0f] p-3 rounded-xl border ${borderColor}`}>
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                        <div>
                          <p className={`${textPrimary} text-sm`}>{item.name}</p>
                          <p className={`${textMuted} text-xs`}>Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="text-[#00d4ff] font-bold">{formatUSD((item.price || 0) * item.quantity)}</p>
                    </div>
                  ))}
                  <Link to="/cart" className="btn-primary w-full justify-center mt-3">View Full Cart</Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div>
              <h3 className={`${textPrimary} text-xl font-display mb-4`}>Profile Settings</h3>
              <div className="space-y-4">
                <div className={`flex items-center gap-4 p-4 bg-gray-50 dark:bg-[#0a0a0f] rounded-xl border ${borderColor}`}>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#ff3366] flex items-center justify-center text-2xl font-bold text-white">
                    {currentUser?.email?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className={`${textPrimary} font-bold`}>{currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User'}</p>
                    <p className={`${textSecondary} text-sm`}>{currentUser?.email}</p>
                    <p className="text-[#00d4ff] text-xs">Member since {new Date(currentUser?.metadata?.creationTime).toLocaleDateString()}</p>
                  </div>
                </div>
                <button className="btn-secondary w-full justify-center">Edit Profile</button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default UserDashboard;