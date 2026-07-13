import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  db,
  auth,
  storage,
  productsRef,
  usersRef,
  ordersRef,
  cartsRef,
  doc,
  addDoc,
  getDocs,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  where,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  collection
} from '../firebase/config';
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
  const [cartTotal, setCartTotal] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);

  // ============ AUTH ============
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
      if (user) {
        loadUserCart(user.uid);
        loadUserWishlist(user.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  // ============ PRODUCTS ============
  const loadProducts = () => {
    const q = query(productsRef, orderBy('createdAt', 'desc'));
    onSnapshot(q, (snapshot) => {
      if (snapshot.empty) {
        setAllProducts([]);
        return;
      }
      const products = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAllProducts(products);
    }, (error) => {
      console.error('Error loading products:', error);
      setAllProducts([]);
    });
  };

  // ============ IMAGE UPLOAD ============
  const uploadImage = async (file, path = 'products') => {
    try {
      if (!file) {
        toast.error('No file selected');
        return null;
      }

      // Create unique filename
      const timestamp = Date.now();
      const fileName = `${path}/${timestamp}_${file.name}`;
      const storageRef = ref(storage, fileName);

      // Upload file
      const snapshot = await uploadBytes(storageRef, file);
      
      // Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      toast.success('Image uploaded successfully!');
      return downloadURL;
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image: ' + error.message);
      return null;
    }
  };

  // ============ ADD PRODUCT WITH IMAGE ============
  const addProductWithImage = async (productData, imageFile) => {
    try {
      let imageUrl = productData.image || '/images/placeholder.jpg';
      
      // Upload image if provided
      if (imageFile) {
        const uploadedUrl = await uploadImage(imageFile, 'products');
        if (uploadedUrl) {
          imageUrl = uploadedUrl;
        }
      }

      const finalProductData = {
        ...productData,
        image: imageUrl,
        createdAt: serverTimestamp()
      };

      const docRef = await addDoc(productsRef, finalProductData);
      toast.success(`${productData.name} added successfully!`);
      return { success: true, productId: docRef.id };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // ============ DELETE PRODUCT WITH IMAGE ============
  const deleteProductWithImage = async (product) => {
    try {
      // Delete image from storage if it's not a placeholder
      if (product.image && !product.image.includes('placeholder')) {
        try {
          const imageRef = ref(storage, product.image);
          await deleteObject(imageRef);
        } catch (storageError) {
          console.log('Storage delete error (image may not exist):', storageError);
        }
      }

      // Delete product from Firestore
      const productRef = doc(db, 'products', product.id);
      await deleteDoc(productRef);
      
      toast.success('Product deleted successfully!');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // ============ CART ============
  const loadUserCart = (userId) => {
    const cartRef = doc(db, 'carts', userId);
    onSnapshot(cartRef, (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setCartItems(data.items || []);
        setCartTotal(data.total || 0);
      } else {
        setCartItems([]);
        setCartTotal(0);
      }
    });
  };

  const addToCart = async (product) => {
    if (!currentUser) {
      toast.error('Please login first');
      return { success: false };
    }

    try {
      const cartRef = doc(db, 'carts', currentUser.uid);
      const cartDoc = await getDoc(cartRef);
      
      let items = [];
      if (cartDoc.exists()) {
        items = cartDoc.data().items || [];
      }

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

      toast.success(`${product.name} added to cart!`);
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false };
    }
  };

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
      return { success: false };
    }
  };

  const updateCartQuantity = async (productId, quantity) => {
    if (!currentUser) return;

    try {
      const cartRef = doc(db, 'carts', currentUser.uid);
      const cartDoc = await getDoc(cartRef);
      
      if (!cartDoc.exists()) return;

      let items = cartDoc.data().items || [];
      const index = items.findIndex(item => item.productId === productId);
      
      if (index > -1) {
        if (quantity <= 0) {
          items.splice(index, 1);
        } else {
          items[index].quantity = quantity;
        }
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
      return { success: false };
    }
  };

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
      return { success: false };
    }
  };

  const getCartCount = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  // ============ WISHLIST ============
  const loadUserWishlist = (userId) => {
    const wishlistRef = doc(db, 'wishlist', userId);
    onSnapshot(wishlistRef, (doc) => {
      if (doc.exists()) {
        setWishlist(doc.data().items || []);
      } else {
        setWishlist([]);
      }
    });
  };

  const addToWishlist = async (product) => {
    if (!currentUser) {
      toast.error('Please login first');
      return;
    }

    try {
      const wishlistRef = doc(db, 'wishlist', currentUser.uid);
      const wishlistDoc = await getDoc(wishlistRef);
      
      let items = [];
      if (wishlistDoc.exists()) {
        items = wishlistDoc.data().items || [];
      }

      if (!items.find(item => item.productId === product.id)) {
        items.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image
        });
      }

      await setDoc(wishlistRef, {
        userId: currentUser.uid,
        items: items,
        updatedAt: serverTimestamp()
      });

      toast.success('Added to wishlist');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const removeFromWishlist = async (productId) => {
    if (!currentUser) return;

    try {
      const wishlistRef = doc(db, 'wishlist', currentUser.uid);
      const wishlistDoc = await getDoc(wishlistRef);
      
      if (!wishlistDoc.exists()) return;

      let items = wishlistDoc.data().items || [];
      items = items.filter(item => item.productId !== productId);

      await setDoc(wishlistRef, {
        userId: currentUser.uid,
        items: items,
        updatedAt: serverTimestamp()
      });

      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.productId === productId);
  };

  // ============ ORDERS ============
  const placeOrder = async (orderData) => {
    if (!currentUser) {
      toast.error('Please login first');
      return { success: false };
    }

    try {
      const cartRef = doc(db, 'carts', currentUser.uid);
      const cartDoc = await getDoc(cartRef);
      
      if (!cartDoc.exists() || cartDoc.data().items.length === 0) {
        toast.error('Cart is empty');
        return { success: false };
      }

      const cartData = cartDoc.data();
      
      const order = {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        items: cartData.items,
        total: cartData.total,
        shippingAddress: orderData.address || {},
        paymentMethod: orderData.paymentMethod || 'card',
        status: 'pending',
        createdAt: serverTimestamp()
      };

      const orderRef = await addDoc(collection(db, 'orders'), order);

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
      return { success: false };
    }
  };

  // ============ ADMIN FUNCTIONS ============
  const getAllUsers = async () => {
    try {
      const snapshot = await getDocs(usersRef);
      const users = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAllUsers(users);
      return { success: true, users };
    } catch (error) {
      console.error('Error loading users:', error);
      return { success: false, error: error.message };
    }
  };

  const getAllOrders = async () => {
    try {
      const q = query(ordersRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const orders = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAllOrders(orders);
      return { success: true, orders };
    } catch (error) {
      console.error('Error loading orders:', error);
      return { success: false, error: error.message };
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const orderRef = doc(db, 'orders', orderId);
      await updateDoc(orderRef, {
        status: status,
        updatedAt: serverTimestamp()
      });
      toast.success('Order status updated!');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  // ============ USER AUTH ============
  const registerUser = async (email, password, userData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        username: userData.username || '',
        createdAt: serverTimestamp()
      });

      await setDoc(doc(db, 'carts', user.uid), {
        userId: user.uid,
        items: [],
        total: 0,
        updatedAt: serverTimestamp()
      });

      await setDoc(doc(db, 'wishlist', user.uid), {
        userId: user.uid,
        items: [],
        updatedAt: serverTimestamp()
      });

      toast.success('Registration successful!');
      return { success: true, user };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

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

  // ============ CONTEXT VALUE ============
  const value = {
    // Auth
    currentUser,
    loading,
    registerUser,
    loginUser,
    logoutUser,
    
    // Products
    allProducts,
    loadProducts,
    addProduct: addProductWithImage,
    deleteProduct: deleteProductWithImage,
    uploadImage,
    uploadProgress,
    
    // Cart
    cartItems,
    cartTotal,
    getCartCount,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    
    // Wishlist
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    
    // Orders
    placeOrder,
    allOrders,
    getAllOrders,
    updateOrderStatus,
    
    // Users (Admin)
    allUsers,
    getAllUsers,
  };

  return (
    <FirestoreContext.Provider value={value}>
      {children}
    </FirestoreContext.Provider>
  );
};