import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="min-h-screen bg-darker flex items-center relative overflow-hidden pt-16">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(#2a2a35_1px,transparent_1px),linear-gradient(90deg,#2a2a35_1px,transparent_1px)] bg-[30px_30px] opacity-10"></div>
      
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-80px)]">
          {/* Left Content */}
          <div data-aos="fade-right">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-10 h-0.5 bg-primary"></span>
              <span className="text-primary text-xs tracking-[3px]">NEW COLLECTION 2024</span>
              <span className="w-10 h-0.5 bg-primary"></span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              <span className="text-transparent [-webkit-text-stroke:2px_#ff3366] block text-[0.8em]">INDUSTRIAL</span>
              <span className="text-light block text-[1.4em] -mt-1">STREETWEAR</span>
              <span className="text-primary text-[2em] opacity-30 block -mt-2">//</span>
            </h1>

            <p className="text-text text-base md:text-lg mb-8 max-w-md leading-relaxed">
              Where functionality meets aesthetics. Engineered for the modern warrior, 
              designed for the urban explorer.
            </p>

            <div className="flex gap-8 mb-8">
              <div>
                <span className="text-light text-2xl font-bold block">50+</span>
                <span className="text-text text-[10px] tracking-[1px]">PRODUCTS</span>
              </div>
              <div>
                <span className="text-light text-2xl font-bold block">10k</span>
                <span className="text-text text-[10px] tracking-[1px]">CUSTOMERS</span>
              </div>
              <div>
                <span className="text-light text-2xl font-bold block">24/7</span>
                <span className="text-text text-[10px] tracking-[1px]">SUPPORT</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary">
                EXPLORE <i className="fas fa-arrow-right ml-2"></i>
              </Link>
              <a href="#studio" className="btn-secondary">
                WATCH REEL <i className="fas fa-play ml-2"></i>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div data-aos="fade-left" className="relative">
            <div className="relative rounded-lg overflow-hidden border-2 border-gray">
              <img src="/images/image1.png" alt="Hero" className="w-full" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
            </div>
            
            {/* Floating Badges */}
            <div className="absolute -top-4 -right-4 bg-dark border-2 border-primary px-3 py-1.5 flex items-center gap-1.5 rounded-full animate-float">
              <i className="fas fa-bolt text-primary text-xs"></i>
              <span className="text-light text-xs font-bold">NEW</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-dark border-2 border-primary px-3 py-1.5 flex items-center gap-1.5 rounded-full animate-float [animation-delay:1s]">
              <i className="fas fa-fire text-primary text-xs"></i>
              <span className="text-light text-xs font-bold">HOT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <span className="text-text text-[10px] tracking-[2px]">SCROLL</span>
        <div className="w-0.5 h-12 bg-gradient-to-b from-primary to-transparent animate-pulse"></div>
      </div>
    </section>
  );
};

export default Hero;