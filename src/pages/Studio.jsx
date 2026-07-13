import React from 'react';
import { motion } from 'framer-motion';

const Studio = () => {
  return (
    <section className="pt-32 pb-20 min-h-[80vh] bg-[#0a0a0f]">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ff3366]">
              STUDIO
            </span>
          </h2>
          <p className="text-gray-400 text-sm tracking-[3px] mt-2">BEHIND THE SCENES</p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#1a1a2e] p-6 rounded-xl border border-[#2a2a4e] hover:border-[#00d4ff] transition-all"
          >
            <div className="text-5xl text-[#00d4ff] mb-4">
              <i className="fas fa-paint-brush"></i>
            </div>
            <h3 className="text-white text-xl font-display mb-2">Design Philosophy</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We believe in creating products that are not just functional but also 
              visually striking. Every piece is designed with attention to detail.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1a1a2e] p-6 rounded-xl border border-[#2a2a4e] hover:border-[#ff3366] transition-all"
          >
            <div className="text-5xl text-[#ff3366] mb-4">
              <i className="fas fa-cogs"></i>
            </div>
            <h3 className="text-white text-xl font-display mb-2">Our Process</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              From concept to creation, we follow a rigorous process that ensures 
              every product meets our high standards.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#1a1a2e] p-6 rounded-xl border border-[#2a2a4e] hover:border-[#00ff88] transition-all"
          >
            <div className="text-5xl text-[#00ff88] mb-4">
              <i className="fas fa-rocket"></i>
            </div>
            <h3 className="text-white text-xl font-display mb-2">Our Mission</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              To revolutionize streetwear by combining industrial aesthetics with 
              modern functionality.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12"
        >
          {[
            { number: '50+', label: 'Products', icon: 'fa-box' },
            { number: '10k+', label: 'Customers', icon: 'fa-users' },
            { number: '24/7', label: 'Support', icon: 'fa-headset' },
            { number: '100%', label: 'Quality', icon: 'fa-check-circle' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-[#1a1a2e] p-4 rounded-xl border border-[#2a2a4e] text-center"
            >
              <div className="text-2xl text-[#00d4ff] mb-1">
                <i className={`fas ${stat.icon}`}></i>
              </div>
              <p className="text-white text-xl font-bold">{stat.number}</p>
              <p className="text-gray-500 text-xs tracking-[1px]">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Studio;