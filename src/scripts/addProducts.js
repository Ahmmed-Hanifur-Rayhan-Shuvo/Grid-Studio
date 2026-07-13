// require ব্যবহার করুন (CommonJS)
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const products = [
  { name: "RED PRINTED T-SHIRT", price: 50, oldPrice: 75, image: "/images/product-1.jpg", rating: 4.5, category: "streetwear", badge: "HOT" },
  { name: "BLACK RUNNING SHOES", price: 40, image: "/images/product-2.jpg", rating: 4.0, category: "footwear", badge: "" },
  { name: "BLUE JOGGER PANTS", price: 45, oldPrice: 65, image: "/images/product-3.jpg", rating: 5.0, category: "bottoms", badge: "SALE" },
  { name: "BLUE PRINTED T-SHIRT", price: 55, image: "/images/product-4.jpg", rating: 4.3, category: "streetwear", badge: "NEW" },
  { name: "GREY SPORTS SHOES", price: 50, image: "/images/product-5.jpg", rating: 4.0, category: "footwear", badge: "" },
  { name: "BLACK TRACK PANTS", price: 40, image: "/images/product-6.jpg", rating: 3.5, category: "bottoms", badge: "" },
  { name: "WHITE SPORTS SOCKS", price: 45, image: "/images/product-7.jpg", rating: 4.5, category: "accessories", badge: "" },
  { name: "SPORTS WATCH", price: 55, image: "/images/product-8.jpg", rating: 4.0, category: "accessories", badge: "" },
  { name: "BLACK SMART BAND", price: 50, image: "/images/product-9.jpg", rating: 4.0, category: "accessories", badge: "" },
  { name: "RED SMART BAND", price: 40, image: "/images/product-10.jpg", rating: 3.5, category: "accessories", badge: "" },
  { name: "GREY RUNNING SHOES", price: 45, oldPrice: 65, image: "/images/product-11.jpg", rating: 4.5, category: "footwear", badge: "SALE" },
  { name: "NIKE SHOES", price: 55, image: "/images/product-12.jpg", rating: 4.0, category: "footwear", badge: "" }
];

const addAllProducts = async () => {
  console.log('🔥 Adding products to Firestore...');
  
  for (const product of products) {
    try {
      const docRef = await db.collection('products').add({
        ...product,
        createdAt: new Date().toISOString()
      });
      console.log(`✅ Added: ${product.name} (ID: ${docRef.id})`);
    } catch (error) {
      console.error(`❌ Error adding ${product.name}:`, error.message);
    }
  }
  
  console.log('🎉 All 12 products added successfully!');
  console.log('📱 Check your Firebase Console now!');
};

addAllProducts();