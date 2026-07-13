import React, { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import AOS from 'aos'
import { Toaster } from 'react-hot-toast'
import { FirestoreProvider } from './context/FirestoreContext'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Account from './pages/Account'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import Contact from './pages/Contact'
import Studio from './pages/Studio'
import ChatBot from './components/ChatBot'
import QuickViewModal from './components/QuickViewModal'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import AnimatedBackground from './components/AnimatedBackground'
import 'aos/dist/aos.css'

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      disable: 'mobile'
    });
    setTimeout(() => setLoading(false), 1500);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  if (loading) return <LoadingScreen />;

  return (
    <ThemeProvider>
      <FirestoreProvider>
        <CustomCursor />
        <AnimatedBackground />
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1a2e',
              color: '#f0f0f0',
              border: '2px solid #00d4ff',
              borderRadius: '8px',
            },
          }}
        />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/account" element={<Account />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/dashboard" element={<UserDashboard />} />
        </Routes>
        <Footer />
        <ChatBot />
        <QuickViewModal />
      </FirestoreProvider>
    </ThemeProvider>
  )
}

export default App