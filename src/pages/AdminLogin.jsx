import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const ADMIN_EMAIL = 'admin@gridstudio.com';
  const ADMIN_PASSWORD = 'admin123';

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (isAdmin === 'true') {
      navigate('/admin/dashboard');
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill all fields');
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setLoading(false);

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem('isAdmin', 'true');
      toast.success('Welcome back, Admin!');
      navigate('/admin/dashboard');
    } else {
      toast.error('Invalid admin credentials');
    }
  };

  // Text colors
  const textPrimary = 'text-[#0a0a0f] dark:text-white';
  const textSecondary = 'text-gray-600 dark:text-gray-300';
  const textMuted = 'text-gray-500 dark:text-gray-400';
  const bgCard = 'bg-white dark:bg-[#1a1a2e]';
  const bgInput = 'bg-gray-50 dark:bg-[#0a0a0f]';
  const borderColor = 'border-gray-200 dark:border-[#2a2a4e]';

  return (
    <section className={`min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-[#0a0a0f] dark:via-[#0a0a1a] dark:to-[#1a0a0a] flex items-center justify-center p-4 transition-colors duration-300`}>
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="max-w-md mx-auto"
        >
          {/* Logo/Header */}
          <div className="text-center mb-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#ff3366] flex items-center justify-center shadow-2xl shadow-[#00d4ff]/20 mx-auto">
                <i className="fas fa-shield-alt text-white text-3xl"></i>
              </div>
            </motion.div>
            <h1 className={`text-3xl font-display ${textPrimary} mt-4`}>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ff3366]">
                Admin Portal
              </span>
            </h1>
            <p className={`${textMuted} text-sm mt-1`}>Secure access to your dashboard</p>
          </div>

          {/* Login Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`${bgCard} ${borderColor} border rounded-2xl shadow-2xl dark:shadow-none p-8 backdrop-blur-sm transition-colors duration-300`}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className={`${textSecondary} text-sm font-medium block mb-2`}>
                  <i className="fas fa-envelope mr-2 text-[#00d4ff]"></i>
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@gridstudio.com"
                    className={`w-full ${bgInput} ${borderColor} border-2 p-3.5 ${textPrimary} rounded-xl outline-none focus:border-[#00d4ff] transition-all duration-300 pl-12`}
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <i className="fas fa-user-shield"></i>
                  </div>
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className={`${textSecondary} text-sm font-medium block mb-2`}>
                  <i className="fas fa-lock mr-2 text-[#ff3366]"></i>
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={`w-full ${bgInput} ${borderColor} border-2 p-3.5 ${textPrimary} rounded-xl outline-none focus:border-[#ff3366] transition-all duration-300 pl-12 pr-12`}
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <i className="fas fa-key"></i>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#00d4ff] transition-colors"
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#00d4ff] focus:ring-[#00d4ff]" />
                  <span className={`${textMuted} text-sm`}>Remember me</span>
                </label>
                <a href="#" className="text-[#00d4ff] text-sm hover:underline">Forgot password?</a>
              </div>

              {/* Login Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] text-white font-bold rounded-xl hover:shadow-xl hover:shadow-[#00d4ff]/30 transition-all duration-300 disabled:opacity-50 text-lg"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Logging in...
                  </span>
                ) : (
                  <span>Login to Dashboard</span>
                )}
              </motion.button>
            </form>

            {/* Demo Credentials */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className={`mt-6 p-4 ${bgInput} rounded-xl border ${borderColor}`}
            >
              <p className={`${textMuted} text-xs text-center`}>
                <span className="font-bold">Demo Credentials</span><br />
                <span className="text-[#00d4ff]">admin@gridstudio.com</span> / <span className="text-[#ff3366]">admin123</span>
              </p>
            </motion.div>

            {/* Back to Home */}
            <div className="text-center mt-4">
              <a href="/" className={`${textMuted} text-sm hover:text-[#00d4ff] transition-colors`}>
                <i className="fas fa-arrow-left mr-2"></i>
                Back to Home
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdminLogin;