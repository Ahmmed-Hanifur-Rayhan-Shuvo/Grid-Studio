import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm GRID AI Assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('hello') || msg.includes('hi')) {
      return "Hello! Welcome to GRID//STUDIO. How can I assist you today?";
    } else if (msg.includes('product')) {
      return "We have a wide range of industrial streetwear products. Check out our Products page!";
    } else if (msg.includes('price')) {
      return "All prices are in USD. We offer competitive pricing with premium quality.";
    } else if (msg.includes('shipping')) {
      return "We offer free shipping on all orders over $50. Delivery takes 3-5 business days.";
    } else if (msg.includes('return')) {
      return "We have a 30-day return policy. If you're not satisfied, you can return any item.";
    } else if (msg.includes('contact')) {
      return "You can reach us at:\n📞 01305860822\n📧 ahmmedhanifurrayhan@gmail.com";
    } else if (msg.includes('about') || msg.includes('studio')) {
      return "GRID//STUDIO is an industrial streetwear brand combining functionality with aesthetics.";
    } else {
      return "Thank you for your message. Our team will get back to you shortly. Meanwhile, you can check our Products page!";
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 800));

    const botResponse = getBotResponse(userMessage);
    setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#ff3366] text-white shadow-2xl shadow-[#00d4ff]/30 flex items-center justify-center text-2xl"
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-robot'}`}></i>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] bg-[#1a1a2e] dark:bg-[#1a1a2e] rounded-2xl shadow-2xl shadow-[#00d4ff]/20 border border-[#2a2a4e] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#00d4ff] to-[#ff3366] p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <i className="fas fa-robot text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold">GRID AI Assistant</h3>
                  <p className="text-xs opacity-80">Online • Ready to help</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-[400px] overflow-y-auto p-4 space-y-3 bg-[#0a0a0f] dark:bg-[#0a0a0f]">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-xl ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-[#00d4ff] to-[#ff3366] text-white'
                        : 'bg-[#1a1a2e] border border-[#2a2a4e] text-gray-200'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-[#1a1a2e] border border-[#2a2a4e] p-3 rounded-xl">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-[#00d4ff] rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-[#00d4ff] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      <span className="w-2 h-2 bg-[#00d4ff] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[#2a2a4e] bg-[#1a1a2e]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-[#0a0a0f] border border-[#2a2a4e] p-3 text-white rounded-xl outline-none focus:border-[#00d4ff] transition-colors"
                />
                <button
                  onClick={handleSend}
                  className="px-4 py-3 bg-gradient-to-r from-[#00d4ff] to-[#ff3366] text-white rounded-xl hover:shadow-lg hover:shadow-[#00d4ff]/30 transition-all"
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;