import React from 'react';

const OfferBanner = () => {
  return (
    <section className="py-20 my-20 bg-gradient-to-br from-darker to-gray">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div data-aos="zoom-in">
            <div className="inline-block px-4 py-1.5 border-2 border-primary text-primary text-xs tracking-[2px] mb-5">LIMITED EDITION</div>
            <h2 className="font-display text-4xl md:text-5xl mb-5">
              <span className="text-transparent [-webkit-text-stroke:2px_#ff3366] block">SMART</span>
              <span className="text-light block -mt-2">BAND 4</span>
            </h2>
            <p className="text-text mb-5">Featuring AMOLED color full-touch display with adjustable brightness.</p>
            <div className="flex items-center gap-4 mb-5">
              <span className="text-primary text-3xl font-bold">$35.00</span>
              <span className="text-text text-xl line-through opacity-70">$50.00</span>
            </div>
            <button className="btn-primary">ADD TO CART</button>
          </div>

          <div className="relative text-center" data-aos="fade-left">
            <img src="/images/exclusive.png" alt="Smart Band" className="max-w-full animate-float" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferBanner;