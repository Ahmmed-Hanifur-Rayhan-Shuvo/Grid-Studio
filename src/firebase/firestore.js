import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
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
} from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD1QJY4WhzTuJ7g9XJyXJq6oUZDZDEP3HU",
  authDomain: "grid-studio-9b632.firebaseapp.com",
  projectId: "grid-studio-9b632",
  storageBucket: "grid-studio-9b632.firebasestorage.app",
  messagingSenderId: "26733643409",
  appId: "1:26733643409:web:fafee0d8b9d3a1db29a130",
  measurementId: "G-D8HLBX2HFW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Collections
const productsCollection = collection(db, 'products');
const usersCollection = collection(db, 'users');
const ordersCollection = collection(db, 'orders');
const cartsCollection = collection(db, 'carts');

export {
  db,
  auth,
  productsCollection,
  usersCollection,
  ordersCollection,
  cartsCollection,
  collection,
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
};