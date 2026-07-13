import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  db,
  auth,
  productsCollection,
  usersCollection,
  ordersCollection,
  cartsCollection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  arrayUnion,
  arrayRemove
} from '../firebase/firestore';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import toast from 'react-hot-toast';

const FirestoreContext = createContext();

export const useFirestore = () => {
  const context = useContext(FirestoreContext);
  if (!context) {
    throw new Error('useFirestore must be used within FirestoreProvider');
  }
  return context;
};

export const FirestoreProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allProducts, setAllProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [userOrders, setUserOrders] = useState([]);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
      if (user) {
        loadUserCart(user.uid);
        loadUserOrders(user.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  // Load Products
  const loadProducts = () => {
    const q = query(productsCollection, orderBy('createdAt', 'desc'));
    onSnapshot(q, (snapshot) => {
      const products = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAllProducts(products);
    });
  };

  // Load User Cart
  const loadUserCart = (userId) => {
    const cartRef = doc(db, 'carts', userId);
    onSnapshot(cartRef, (doc) => {
      if (doc.exists()) {
        setCartItems(doc.data().items || []);
      } else {
        setCartItems([]);
      }
    });
  };

  // Load User Orders
  const loadUserOrders = (userId) => {
    const q = query(
      ordersCollection,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    onSnapshot(q, (snapshot) => {
      const orders = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUserOrders(orders);
    });
  };

  // Register User
  const registerUser = async (email, password, userData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        username: userData.username || '',
        createdAt: serverTimestamp(),
        ...userData
      });

      // Create empty cart
      await setDoc(doc(db, 'carts', user.uid), {
        userId: user.uid,
        items: [],
        total: 0,
        updatedAt: serverTimestamp()
      });

      toast.success('Registration successful!');
      return { success: true, user };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // Login User
  const loginUser = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      toast.success('Login successful!');
      return { success: true, user: userCredential.user };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // Logout User
  const logoutUser = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // Add to Cart
  const addToCart = async (product) => {
    if (!currentUser) {
      toast.error('Please login first');
      return { success: false, error: 'Not logged in' };
    }

    try {
      const cartRef = doc(db, 'carts', currentUser.uid);
      const cartDoc = await getDoc(cartRef);
      
      let items = [];
      if (cartDoc.exists()) {
        items = cartDoc.data().items || [];
      }

      // Check if product exists
      const existingIndex = items.findIndex(item => item.productId === product.id);
      if (existingIndex > -1) {
        items[existingIndex].quantity += 1;
      } else {
        items.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        });
      }

      const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      await setDoc(cartRef, {
        userId: currentUser.uid,
        items: items,
        total: total,
        updatedAt: serverTimestamp()
      });

      toast.success('Added to cart');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // Remove from Cart
  const removeFromCart = async (productId) => {
    if (!currentUser) return;

    try {
      const cartRef = doc(db, 'carts', currentUser.uid);
      const cartDoc = await getDoc(cartRef);
      
      if (!cartDoc.exists()) return;

      let items = cartDoc.data().items || [];
      items = items.filter(item => item.productId !== productId);

      const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      await updateDoc(cartRef, {
        items: items,
        total: total,
        updatedAt: serverTimestamp()
      });

      toast.success('Removed from cart');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // Update Cart Quantity
  const updateCartQuantity = async (productId, quantity) => {
    if (!currentUser) return;

    try {
      const cartRef = doc(db, 'carts', currentUser.uid);
      const cartDoc = await getDoc(cartRef);
      
      if (!cartDoc.exists()) return;

      let items = cartDoc.data().items || [];
      const index = items.findIndex(item => item.productId === productId);
      
      if (index > -1) {
        items[index].quantity = quantity;
      }

      const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      await updateDoc(cartRef, {
        items: items,
        total: total,
        updatedAt: serverTimestamp()
      });

      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // Clear Cart
  const clearCart = async () => {
    if (!currentUser) return;

    try {
      const cartRef = doc(db, 'carts', currentUser.uid);
      await setDoc(cartRef, {
        userId: currentUser.uid,
        items: [],
        total: 0,
        updatedAt: serverTimestamp()
      });

      toast.success('Cart cleared');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // Place Order
  const placeOrder = async (orderData) => {
    if (!currentUser) {
      toast.error('Please login first');
      return { success: false, error: 'Not logged in' };
    }

    try {
      const cartRef = doc(db, 'carts', currentUser.uid);
      const cartDoc = await getDoc(cartRef);
      
      if (!cartDoc.exists() || cartDoc.data().items.length === 0) {
        toast.error('Cart is empty');
        return { success: false, error: 'Cart is empty' };
      }

      const cartData = cartDoc.data();
      
      // Create order
      const order = {
        userId: currentUser.uid,
        items: cartData.items,
        total: cartData.total,
        shippingAddress: orderData.address || {},
        paymentMethod: orderData.paymentMethod || 'card',
        status: 'pending',
        createdAt: serverTimestamp()
      };

      const orderRef = await addDoc(ordersCollection, order);

      // Clear cart
      await setDoc(cartRef, {
        userId: currentUser.uid,
        items: [],
        total: 0,
        updatedAt: serverTimestamp()
      });

      toast.success('Order placed successfully!');
      return { success: true, orderId: orderRef.id };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // Add Product (Admin)
const addProduct = async (productData) => {
  try {
    const docRef = await addDoc(productsCollection, {
      ...productData,
      createdAt: serverTimestamp()
    });
    toast.success(`${productData.name} added!`);
    return { success: true, productId: docRef.id };
  } catch (error) {
    toast.error(error.message);
    return { success: false, error: error.message };
  }
};

  const value = {
    currentUser,
    loading,
    allProducts,
    cartItems,
    userOrders,
    registerUser,
    loginUser,
    logoutUser,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    placeOrder,
    addProduct,
    loadProducts,
    setAllProducts
  };

  return (
    <FirestoreContext.Provider value={value}>
      {children}
    </FirestoreContext.Provider>
  );
};