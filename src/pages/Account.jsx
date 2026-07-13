import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFirestore } from '../context/FirestoreContext';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Account = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { currentUser, loginUser, registerUser } = useFirestore();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please fill all fields');
      return;
    }
    setLoading(true);
    const result = await loginUser(email, password);
    setLoading(false);
    if (result.success) {
      navigate('/');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username || !email || !password || !confirmPassword) {
      alert('Please fill all fields');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    setLoading(true);
    const result = await registerUser(email, password, { username });
    setLoading(false);
    if (result.success) {
      setIsLogin(true);
      setEmail('');
      setPassword('');
      setUsername('');
      setConfirmPassword('');
      alert('Registration successful! Please login.');
    }
  };

  const inputClass = `w-full bg-gray-50 dark:bg-[#0a0a0f] border-2 border-gray-200 dark:border-[#2a2a4e] p-3 text-[#0a0a0f] dark:text-white rounded-xl outline-none focus:border-[#00d4ff] transition-all duration-300 placeholder-gray-400 dark:placeholder-gray-500`;

  return (
    <section className="pt-32 pb-20 min-h-[80vh] bg-gray-50 dark:bg-[#0a0a0f] transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-[#1a1a2e] p-8 rounded-2xl border border-gray-200 dark:border-[#2a2a4e] shadow-lg dark:shadow-none transition-colors duration-300"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display text-[#0a0a0f] dark:text-white">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                {isLogin ? 'Login to your account' : 'Register to get started'}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex rounded-xl bg-gray-100 dark:bg-[#0a0a0f] p-1 mb-6">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${
                  isLogin 
                    ? 'bg-[#00d4ff] text-[#0a0a0f] shadow-lg shadow-[#00d4ff]/20' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-[#0a0a0f] dark:hover:text-white'
                }`}
              >
                LOGIN
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${
                  !isLogin 
                    ? 'bg-[#00d4ff] text-[#0a0a0f] shadow-lg shadow-[#00d4ff]/20' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-[#0a0a0f] dark:hover:text-white'
                }`}
              >
                REGISTER
              </button>
            </div>

            {/* Login Form */}
            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={inputClass}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-[#00d4ff] to-[#0099ff] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#00d4ff]/30 transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? 'Logging in...' : 'Login'}
                </button>

                <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setIsLogin(false)}
                    className="text-[#00d4ff] hover:underline font-medium"
                  >
                    Register
                  </button>
                </p>
              </form>
            ) : (
              // Register Form
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose a username"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    className={inputClass}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-[#00d4ff] to-[#0099ff] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#00d4ff]/30 transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? 'Registering...' : 'Register'}
                </button>

                <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setIsLogin(true)}
                    className="text-[#00d4ff] hover:underline font-medium"
                  >
                    Login
                  </button>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Account;