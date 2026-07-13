import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-darker pt-20 pb-8 border-t-2 border-primary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div>
            <div className="mb-4">
              <span className="font-display font-extrabold text-light text-2xl">GRID</span>
              <span className="font-display text-primary text-2xl skew-x-[-10deg] inline-block">//</span>
              <span className="font-display font-extrabold text-light text-2xl">STUDIO</span>
            </div>
            <p className="text-text text-sm mb-6">Industrial streetwear for the modern era.</p>
            <div className="flex gap-4">
              <a href="#" className="text-text text-xl hover:text-primary transition-all"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-text text-xl hover:text-primary transition-all"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-text text-xl hover:text-primary transition-all"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          <div>
            <h4 className="text-light text-base mb-4">EXPLORE</h4>
            <ul className="list-none space-y-2">
              <li><Link to="/products" className="text-text text-sm hover:text-primary">NEW ARRIVALS</Link></li>
              <li><Link to="/products" className="text-text text-sm hover:text-primary">BESTSELLERS</Link></li>
              <li><a href="#studio" className="text-text text-sm hover:text-primary">COLLECTIONS</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-light text-base mb-4">SUPPORT</h4>
            <ul className="list-none space-y-2">
              <li><a href="#" className="text-text text-sm hover:text-primary">FAQ</a></li>
              <li><a href="#" className="text-text text-sm hover:text-primary">SHIPPING</a></li>
              <li><a href="#" className="text-text text-sm hover:text-primary">RETURNS</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-light text-base mb-4">STUDIO</h4>
            <ul className="list-none space-y-2">
              <li><a href="#" className="text-text text-sm hover:text-primary">ABOUT US</a></li>
              <li><a href="#" className="text-text text-sm hover:text-primary">CAREERS</a></li>
              <li><a href="#" className="text-text text-sm hover:text-primary">CONTACT</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-4 border-t border-gray text-sm">
          <p className="text-text text-xs">© 2024 GRID//STUDIO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="text-text text-xs hover:text-primary">PRIVACY</a>
            <a href="#" className="text-text text-xs hover:text-primary">TERMS</a>
            <a href="#" className="text-text text-xs hover:text-primary">COOKIES</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;