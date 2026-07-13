import React from 'react';

const Brands = () => {
  const brands = [
    '/images/logo-godrej.png',
    '/images/logo-oppo.png',
    '/images/logo-coca-cola.png',
    '/images/logo-paypal.png',
    '/images/logo-philips.png'
  ];

  return (
    <section className="py-20 overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="section-title"><span className="title-bracket">[</span>TRUSTED<span className="title-bracket">]</span></h2>
        <p className="section-subtitle">BY INDUSTRY LEADERS</p>
        <div className="section-line"></div>
      </div>

      <div className="flex gap-16 animate-marquee">
        {[...brands, ...brands].map((brand, i) => (
          <img key={i} src={brand} alt="Brand" className="h-12 w-auto grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all" />
        ))}
      </div>
    </section>
  );
};

export default Brands;