import React, { useState, useEffect } from 'react';
import { useFirestore } from '../context/FirestoreContext';

const WishlistButton = ({ product }) => {
  const { currentUser, addToWishlist, removeFromWishlist, isInWishlist } = useFirestore();
  const [inWishlist, setInWishlist] = useState(false);

  useEffect(() => {
    if (currentUser && product) {
      const check = isInWishlist(product.id);
      setInWishlist(check);
    }
  }, [currentUser, product, isInWishlist]);

  const handleToggle = async () => {
    if (!currentUser) {
      toast.error('Please login first');
      return;
    }

    if (inWishlist) {
      await removeFromWishlist(product.id);
      setInWishlist(false);
    } else {
      await addToWishlist(product);
      setInWishlist(true);
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`w-10 h-10 rounded-full border-2 ${
        inWishlist 
          ? 'bg-primary border-primary text-dark' 
          : 'border-light text-light hover:bg-primary hover:border-primary hover:text-dark'
      } transition-all duration-300 flex items-center justify-center`}
    >
      <i className={`${inWishlist ? 'fas' : 'far'} fa-heart`}></i>
    </button>
  );
};

export default WishlistButton;