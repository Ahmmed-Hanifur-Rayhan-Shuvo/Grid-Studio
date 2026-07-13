import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="relative w-14 h-8 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#ff3366] p-1 transition-all duration-300"
    >
      <motion.div
        animate={{ x: isDark ? 0 : 24 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center"
      >
        {isDark ? (
          <i className="fas fa-moon text-[#0a0a0f] text-xs"></i>
        ) : (
          <i className="fas fa-sun text-[#ff3366] text-xs"></i>
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;