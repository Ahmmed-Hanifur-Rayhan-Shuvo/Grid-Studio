import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFirestore } from '../context/FirestoreContext';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';

const AdminDashboard = () => {
  const { 
    allProducts, 
    loadProducts, 
    addProduct, 
    deleteProduct, 
    getAllUsers, 
    getAllOrders, 
    allUsers, 
    allOrders,
    uploadProgress
  } = useFirestore();
  
  const { isDark } = useTheme();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('products');
  const [isLoading, setIsLoading] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    oldPrice: '',
    image: '',
    rating: '',
    category: '',
    badge: ''
  });

  // Check admin authentication and load data
  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    
    if (!isAdmin || isAdmin !== 'true') {
      navigate('/admin');
      return;
    }
    
    const loadData = async () => {
      setIsLoading(true);
      try {
        await loadProducts();
        await getAllUsers();
        await getAllOrders();
      } catch (error) {
        console.error('Error loading data:', error);
        toast.error('Failed to load data');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Handle Image Selection
  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Add Product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const productData = {
      name: formData.name,
      price: parseFloat(formData.price) || 0,
      oldPrice: formData.oldPrice ? parseFloat(formData.oldPrice) : null,
      rating: parseFloat(formData.rating) || 4,
      category: formData.category || 'general',
      badge: formData.badge || '',
    };
    
    const result = await addProduct(productData, imageFile);
    setLoading(false);
    
    if (result.success) {
      setShowAddModal(false);
      setFormData({ 
        name: '', 
        price: '', 
        oldPrice: '', 
        image: '', 
        rating: '', 
        category: '', 
        badge: '' 
      });
      setImageFile(null);
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Handle Delete Product
  const handleDeleteProduct = async () => {
    if (!selectedProduct) return;
    setLoading(true);
    await deleteProduct(selectedProduct);
    setLoading(false);
    setShowDeleteModal(false);
    setSelectedProduct(null);
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    toast.success('Logged out successfully');
    navigate('/admin');
  };

  // Stats
  const stats = {
    totalProducts: allProducts?.length || 0,
    totalUsers: allUsers?.length || 0,
    totalOrders: allOrders?.length || 0,
    revenue: allOrders?.reduce((sum, order) => sum + (order.total || 0), 0) || 0
  };

  // Tabs
  const tabs = [
    { id: 'products', icon: 'fa-box', label: 'Products', count: stats.totalProducts },
    { id: 'users', icon: 'fa-users', label: 'Users', count: stats.totalUsers },
    { id: 'orders', icon: 'fa-shopping-bag', label: 'Orders', count: stats.totalOrders }
  ];

  // Text color classes
  const textPrimary = 'text-[#0a0a0f] dark:text-white';
  const textSecondary = 'text-gray-600 dark:text-gray-300';
  const textMuted = 'text-gray-500 dark:text-gray-400';
  const bgCard = 'bg-white dark:bg-[#1a1a2e]';
  const bgInput = 'bg-gray-50 dark:bg-[#0a0a0f]';
  const borderColor = 'border-gray-200 dark:border-[#2a2a4e]';

  // Loading State
  if (isLoading) {
    return (
      <section className={`min-h-screen bg-gray-50 dark:bg-[#0a0a0f] flex items-center justify-center transition-colors duration-300`}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00d4ff]/20 border-t-[#00d4ff] rounded-full animate-spin mx-auto"></div>
          <p className={`${textSecondary} mt-4`}>Loading dashboard...</p>
        </div>
      </section>
    );
  }

  return (
    <section className={`min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-[#0a0a0f] dark:via-[#0a0a1a] dark:to-[#1a0a0a] pt-24 pb-12 px-4 transition-colors duration-300`}>
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-between items-center mb-8"
        >
          <div>
            <h1 className={`text-3xl md:text-4xl font-display ${textPrimary}`}>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ff3366]">
                Dashboard
              </span>
            </h1>
            <p className={`${textMuted} text-sm tracking-[2px]`}>Welcome back, Admin</p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddModal(true)}
              className="px-5 py-2.5 bg-gradient-to-r from-[#00d4ff] to-[#0099ff] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#00d4ff]/30 transition-all flex items-center gap-2"
            >
              <i className="fas fa-plus"></i> Add Product
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className={`px-5 py-2.5 ${bgCard} ${textSecondary} ${borderColor} border rounded-xl hover:border-[#ff3366] hover:text-[#ff3366] transition-all flex items-center gap-2`}
            >
              <i className="fas fa-sign-out-alt"></i> Logout
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { icon: 'fa-box', label: 'Total Products', value: stats.totalProducts, color: 'from-[#00d4ff] to-[#0099ff]', iconBg: 'bg-[#00d4ff]/20' },
            { icon: 'fa-users', label: 'Total Users', value: stats.totalUsers, color: 'from-[#ff3366] to-[#ff6b6b]', iconBg: 'bg-[#ff3366]/20' },
            { icon: 'fa-shopping-bag', label: 'Total Orders', value: stats.totalOrders, color: 'from-[#00ff88] to-[#00d4ff]', iconBg: 'bg-[#00ff88]/20' },
            { icon: 'fa-money-bill-wave', label: 'Revenue', value: `$${stats.revenue.toFixed(2)}`, color: 'from-[#ff6b6b] to-[#ee5a24]', iconBg: 'bg-[#ff6b6b]/20' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03, y: -2 }}
              className={`${bgCard} ${borderColor} border p-5 rounded-2xl shadow-sm dark:shadow-none transition-all`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${stat.iconBg} flex items-center justify-center`}>
                  <i className={`fas ${stat.icon} text-[#00d4ff] dark:text-[#00d4ff] text-xl`}></i>
                </div>
                <div>
                  <p className={`${textMuted} text-xs tracking-[1px]`}>{stat.label}</p>
                  <p className={`${textPrimary} text-2xl font-bold`}>{stat.value}</p>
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
              className={`px-5 py-2.5 rounded-xl font-bold text-sm tracking-[1px] transition-all duration-300 flex items-center gap-2 ${
                activeTab === tab.id 
                  ? 'bg-gradient-to-r from-[#00d4ff] to-[#ff3366] text-white shadow-lg shadow-[#00d4ff]/30' 
                  : `${bgCard} ${textSecondary} ${borderColor} border hover:border-[#00d4ff] hover:text-[#00d4ff]`
              }`}
            >
              <i className={`fas ${tab.icon}`}></i>
              {tab.label}
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-[#2a2a4e] text-gray-500 dark:text-gray-400'
              }`}>
                {tab.count}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Content - Products Tab */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`${bgCard} ${borderColor} border rounded-2xl p-6 shadow-sm dark:shadow-none transition-colors duration-300 overflow-x-auto`}
          >
            {activeTab === 'products' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className={`${textPrimary} text-lg font-display`}>All Products</h3>
                  <span className={`${textMuted} text-sm`}>{allProducts?.length || 0} items</span>
                </div>
                {allProducts?.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-5xl text-gray-300 dark:text-gray-600 mb-4">📦</div>
                    <p className={`${textMuted}`}>No products found</p>
                    <button onClick={() => setShowAddModal(true)} className="btn-primary mt-4">Add First Product</button>
                  </div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className={`border-b ${borderColor}`}>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Image</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Name</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Price</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Category</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allProducts.map((product, index) => (
                        <motion.tr 
                          key={product.id} 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`border-b ${borderColor} hover:bg-[#00d4ff]/5 transition-all`}
                        >
                          <td className="py-3">
                            <img 
                              src={product.image || '/images/placeholder.jpg'} 
                              alt={product.name} 
                              className="w-12 h-12 object-cover rounded-lg border border-[#2a2a4e]" 
                            />
                          </td>
                          <td className={`${textPrimary} text-sm font-medium`}>{product.name}</td>
                          <td className="text-[#00d4ff] text-sm font-bold">${product.price}</td>
                          <td className={`${textMuted} text-sm capitalize`}>{product.category || 'General'}</td>
                          <td>
                            <button
                              onClick={() => {
                                setSelectedProduct(product);
                                setShowDeleteModal(true);
                              }}
                              className="text-[#ff3366] hover:text-[#ff6b6b] transition-colors p-2 hover:bg-[#ff3366]/10 rounded-lg"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className={`${textPrimary} text-lg font-display`}>All Users</h3>
                  <span className={`${textMuted} text-sm`}>{allUsers?.length || 0} users</span>
                </div>
                {allUsers?.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-5xl text-gray-300 dark:text-gray-600 mb-4">👤</div>
                    <p className={`${textMuted}`}>No users found</p>
                  </div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className={`border-b ${borderColor}`}>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>User</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Email</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allUsers.map((user, index) => (
                        <motion.tr 
                          key={user.id} 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`border-b ${borderColor}`}
                        >
                          <td className={`${textPrimary} text-sm py-3 font-medium`}>
                            {user.username || user.email?.split('@')[0] || 'User'}
                          </td>
                          <td className={`${textSecondary} text-sm py-3`}>{user.email}</td>
                          <td className={`${textMuted} text-sm py-3`}>
                            {new Date(user.createdAt?.toDate?.() || user.createdAt).toLocaleDateString()}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className={`${textPrimary} text-lg font-display`}>All Orders</h3>
                  <span className={`${textMuted} text-sm`}>{allOrders?.length || 0} orders</span>
                </div>
                {allOrders?.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-5xl text-gray-300 dark:text-gray-600 mb-4">🛒</div>
                    <p className={`${textMuted}`}>No orders found</p>
                  </div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className={`border-b ${borderColor}`}>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Order ID</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>User</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Total</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Status</th>
                        <th className={`text-left py-3 text-[#00d4ff] text-xs tracking-[2px] font-bold`}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allOrders.map((order, index) => (
                        <motion.tr 
                          key={order.id} 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`border-b ${borderColor}`}
                        >
                          <td className={`${textMuted} text-sm py-3 font-mono`}>
                            #{order.id?.slice(0, 8)}
                          </td>
                          <td className={`${textSecondary} text-sm py-3`}>
                            {order.userEmail?.split('@')[0] || 'User'}
                          </td>
                          <td className="text-[#00d4ff] text-sm font-bold py-3">
                            ${order.total?.toFixed(2)}
                          </td>
                          <td className="py-3">
                            <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                              order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                              order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                              order.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {order.status || 'pending'}
                            </span>
                          </td>
                          <td className={`${textMuted} text-sm py-3`}>
                            {new Date(order.createdAt?.toDate?.() || order.createdAt).toLocaleDateString()}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Add Product Modal with Image Upload */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`${bgCard} ${borderColor} border max-w-2xl w-full p-6 rounded-2xl max-h-[90vh] overflow-y-auto shadow-2xl`}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className={`${textPrimary} text-2xl font-display`}>
                  <i className="fas fa-plus-circle text-[#00d4ff] mr-2"></i>
                  Add New Product
                </h2>
                <button 
                  onClick={() => setShowAddModal(false)} 
                  className={`${textPrimary} text-3xl hover:text-[#ff3366] transition-colors`}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <form onSubmit={handleAddProduct} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Product Name */}
                  <div>
                    <label className={`${textSecondary} text-sm font-medium block mb-1`}>
                      Product Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full ${bgInput} ${borderColor} border-2 p-3 ${textPrimary} rounded-xl outline-none focus:border-[#00d4ff] transition-colors`}
                      required
                    />
                  </div>

                  {/* Price */}
                  <div>
                    <label className={`${textSecondary} text-sm font-medium block mb-1`}>
                      Price (USD) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className={`w-full ${bgInput} ${borderColor} border-2 p-3 ${textPrimary} rounded-xl outline-none focus:border-[#00d4ff] transition-colors`}
                      required
                    />
                  </div>

                  {/* Old Price */}
                  <div>
                    <label className={`${textSecondary} text-sm font-medium block mb-1`}>
                      Old Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.oldPrice}
                      onChange={(e) => setFormData({ ...formData, oldPrice: e.target.value })}
                      className={`w-full ${bgInput} ${borderColor} border-2 p-3 ${textPrimary} rounded-xl outline-none focus:border-[#00d4ff] transition-colors`}
                    />
                  </div>

                  {/* Rating */}
                  <div>
                    <label className={`${textSecondary} text-sm font-medium block mb-1`}>
                      Rating (0-5)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.rating}
                      onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                      placeholder="4.5"
                      className={`w-full ${bgInput} ${borderColor} border-2 p-3 ${textPrimary} rounded-xl outline-none focus:border-[#00d4ff] transition-colors`}
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className={`${textSecondary} text-sm font-medium block mb-1`}>
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className={`w-full ${bgInput} ${borderColor} border-2 p-3 ${textPrimary} rounded-xl outline-none focus:border-[#00d4ff] transition-colors`}
                    >
                      <option value="">Select Category</option>
                      <option value="streetwear">STREETWEAR</option>
                      <option value="footwear">FOOTWEAR</option>
                      <option value="bottoms">BOTTOMS</option>
                      <option value="accessories">ACCESSORIES</option>
                    </select>
                  </div>

                  {/* Badge */}
                  <div>
                    <label className={`${textSecondary} text-sm font-medium block mb-1`}>
                      Badge
                    </label>
                    <select
                      value={formData.badge}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      className={`w-full ${bgInput} ${borderColor} border-2 p-3 ${textPrimary} rounded-xl outline-none focus:border-[#00d4ff] transition-colors`}
                    >
                      <option value="">No Badge</option>
                      <option value="HOT">🔥 HOT</option>
                      <option value="NEW">✨ NEW</option>
                      <option value="SALE">💰 SALE</option>
                    </select>
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className={`${textSecondary} text-sm font-medium block mb-1`}>
                    Product Image
                  </label>
                  <div className={`border-2 border-dashed ${borderColor} rounded-xl p-4 text-center ${bgInput} transition-colors hover:border-[#00d4ff]`}>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageSelect}
                      accept="image/*"
                      className="hidden"
                      id="imageUpload"
                    />
                    {imagePreview ? (
                      <div className="relative">
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          className="max-h-48 mx-auto rounded-lg object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setImageFile(null);
                            setImagePreview(null);
                            if (fileInputRef.current) {
                              fileInputRef.current.value = '';
                            }
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                    ) : (
                      <label htmlFor="imageUpload" className="cursor-pointer block">
                        <div className="text-4xl text-gray-400 mb-2">
                          <i className="fas fa-cloud-upload-alt"></i>
                        </div>
                        <p className={`${textMuted} text-sm`}>
                          Click to upload or drag and drop
                        </p>
                        <p className={`${textMuted} text-xs mt-1`}>
                          PNG, JPG, WEBP (Max 5MB)
                        </p>
                      </label>
                    )}
                  </div>
                  {uploadProgress > 0 && uploadProgress < 100 && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 dark:bg-[#2a2a4e] rounded-full h-2">
                        <div 
                          className="bg-[#00d4ff] h-2 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        ></div>
                      </div>
                      <p className={`${textMuted} text-xs mt-1`}>Uploading: {uploadProgress}%</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 mt-4 pt-4 border-t ${borderColor}">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" 
                    disabled={loading} 
                    className="flex-1 py-3 bg-gradient-to-r from-[#00d4ff] to-[#0099ff] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#00d4ff]/30 transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Adding...
                      </span>
                    ) : (
                      <span><i className="fas fa-plus mr-2"></i>Add Product</span>
                    )}
                  </motion.button>
                  <button 
                    type="button" 
                    onClick={() => setShowAddModal(false)} 
                    className={`px-6 py-3 ${bgCard} ${textSecondary} ${borderColor} border rounded-xl hover:border-[#ff3366] transition-all`}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Modal */}
      <AnimatePresence>
        {showDeleteModal && selectedProduct && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`${bgCard} ${borderColor} border max-w-md w-full p-6 rounded-2xl shadow-2xl`}
            >
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-exclamation-triangle text-4xl text-[#ff3366]"></i>
                </div>
                <h2 className={`${textPrimary} text-xl font-display mb-2`}>Delete Product</h2>
                <p className={`${textSecondary} mb-4`}>
                  Are you sure you want to delete <br />
                  <span className={`${textPrimary} font-bold text-lg`}>"{selectedProduct.name}"</span>?
                </p>
                <p className={`${textMuted} text-sm mb-6`}>This action cannot be undone.</p>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDeleteProduct}
                    disabled={loading}
                    className="flex-1 py-3 bg-gradient-to-r from-[#ff3366] to-[#ee5a24] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#ff3366]/30 transition-all disabled:opacity-50"
                  >
                    {loading ? 'Deleting...' : 'Yes, Delete'}
                  </motion.button>
                  <button
                    onClick={() => {
                      setShowDeleteModal(false);
                      setSelectedProduct(null);
                    }}
                    className={`flex-1 py-3 ${bgCard} ${textSecondary} ${borderColor} border rounded-xl hover:border-[#00d4ff] transition-all`}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AdminDashboard;