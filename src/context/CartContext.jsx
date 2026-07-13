import React, { createContext, useState, useEffect, useContext } from 'react'
import toast from 'react-hot-toast'
import { useFirebase } from './FirebaseContext'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const { currentUser, addToCart: firebaseAddToCart, removeFromCart: firebaseRemoveFromCart, updateCartQuantity: firebaseUpdateQuantity, clearCart: firebaseClearCart } = useFirebase()
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])

  // Load cart from localStorage initially
  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    const savedWishlist = localStorage.getItem('wishlist')
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist))
    }
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  // Add to cart
  const addToCart = async (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    toast.success(`Added ${product.name} to cart`)

    // Save to Firebase if user is logged in
    if (currentUser) {
      await firebaseAddToCart(currentUser.uid, product)
    }
  }

  // Remove from cart
  const removeFromCart = async (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
    toast.success('Removed from cart')
    
    if (currentUser) {
      // Need to get the cart item ID from Firebase
      // This requires additional logic to track Firebase keys
    }
  }

  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    )
    if (currentUser) {
      // Update in Firebase
    }
  }

  const clearCart = async () => {
    setCart([])
    toast.success('Cart cleared')
    if (currentUser) {
      await firebaseClearCart(currentUser.uid)
    }
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id)
      if (exists) {
        toast.success('Removed from wishlist')
        return prev.filter(item => item.id !== product.id)
      }
      toast.success('Added to wishlist')
      return [...prev, product]
    })
  }

  const isInWishlist = (id) => {
    return wishlist.some(item => item.id === id)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        toggleWishlist,
        isInWishlist
      }}
    >
      {children}
    </CartContext.Provider>
  )
}