import React, { useEffect } from 'react';
import { useFirestore } from '../context/FirestoreContext';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import OfferBanner from '../components/OfferBanner';
import Testimonials from '../components/Testimonials';
import Brands from '../components/Brands';

const Home = () => {
  const { loadProducts } = useFirestore();

  useEffect(() => {
    window.scrollTo(0, 0);
    loadProducts();
  }, []);

  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <OfferBanner />
      <Testimonials />
      <Brands />
    </main>
  );
};

export default Home;