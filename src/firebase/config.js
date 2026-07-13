import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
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
  where 
} from "firebase/firestore";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { 
  getStorage, 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// ✅ সঠিক Firebase Config (Comma যোগ করা হয়েছে)
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDrx8LzQBldbY7ihzZYn7X8-O-v0gchHpw",
  authDomain: "ecommerce-website-a9825.firebaseapp.com",
  databaseURL: "https://ecommerce-website-a9825-default-rtdb.firebaseio.com",
  projectId: "ecommerce-website-a9825",
  storageBucket: "ecommerce-website-a9825.firebasestorage.app",
  messagingSenderId: "653103333078",
  appId: "1:653103333078:web:7f4032dd1c2ff4e012d377",
  measurementId: "G-Z0E37V4XXB"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const analytics = getAnalytics(app);

// Collections
const productsRef = collection(db, 'products');
const usersRef = collection(db, 'users');
const ordersRef = collection(db, 'orders');
const cartsRef = collection(db, 'carts');

export {
  app,
  db,
  auth,
  storage,
  analytics,
  productsRef,
  usersRef,
  ordersRef,
  cartsRef,
  collection,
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
  onAuthStateChanged
};