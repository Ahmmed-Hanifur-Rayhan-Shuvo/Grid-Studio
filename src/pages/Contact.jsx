import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    toast.success('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="pt-32 pb-20 min-h-[80vh] bg-gray-50 dark:bg-[#0a0a0f] transition-colors duration-300">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display text-[#0a0a0f] dark:text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ff3366]">
              CONTACT
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm tracking-[3px] mt-2">GET IN TOUCH</p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-[#1a1a2e] p-6 rounded-xl border border-gray-200 dark:border-[#2a2a4e] shadow-lg dark:shadow-none transition-colors duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#00d4ff]/20 flex items-center justify-center">
                  <i className="fas fa-user text-[#00d4ff] text-lg"></i>
                </div>
                <div>
                  <h4 className="text-[#0a0a0f] dark:text-white font-bold">Name</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Ahmmed Hanifur Rayhan Shuvo</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#1a1a2e] p-6 rounded-xl border border-gray-200 dark:border-[#2a2a4e] shadow-lg dark:shadow-none transition-colors duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#ff3366]/20 flex items-center justify-center">
                  <i className="fas fa-phone text-[#ff3366] text-lg"></i>
                </div>
                <div>
                  <h4 className="text-[#0a0a0f] dark:text-white font-bold">Phone</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">01305860822</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#1a1a2e] p-6 rounded-xl border border-gray-200 dark:border-[#2a2a4e] shadow-lg dark:shadow-none transition-colors duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#00ff88]/20 flex items-center justify-center">
                  <i className="fas fa-envelope text-[#00ff88] text-lg"></i>
                </div>
                <div>
                  <h4 className="text-[#0a0a0f] dark:text-white font-bold">Email</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">ahmmedhanifurrayhan@gmail.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-[#1a1a2e] p-8 rounded-2xl border border-gray-200 dark:border-[#2a2a4e] shadow-xl dark:shadow-none transition-colors duration-300"
          >
            <h3 className="text-[#0a0a0f] dark:text-white text-2xl font-display mb-6">Send Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-600 dark:text-gray-400 text-sm mb-1">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-gray-50 dark:bg-[#0a0a0f] border-2 border-gray-200 dark:border-[#2a2a4e] p-3 text-[#0a0a0f] dark:text-white outline-none focus:border-[#00d4ff] transition-colors rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-600 dark:text-gray-400 text-sm mb-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-gray-50 dark:bg-[#0a0a0f] border-2 border-gray-200 dark:border-[#2a2a4e] p-3 text-[#0a0a0f] dark:text-white outline-none focus:border-[#00d4ff] transition-colors rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-600 dark:text-gray-400 text-sm mb-1">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full bg-gray-50 dark:bg-[#0a0a0f] border-2 border-gray-200 dark:border-[#2a2a4e] p-3 text-[#0a0a0f] dark:text-white outline-none focus:border-[#00d4ff] transition-colors rounded-lg"
                />
              </div>

              <div>
                <label className="block text-gray-600 dark:text-gray-400 text-sm mb-1">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full bg-gray-50 dark:bg-[#0a0a0f] border-2 border-gray-200 dark:border-[#2a2a4e] p-3 text-[#0a0a0f] dark:text-white outline-none focus:border-[#00d4ff] transition-colors rounded-lg"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] text-white font-bold rounded-lg hover:shadow-lg hover:shadow-[#00d4ff]/30 transition-all"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;