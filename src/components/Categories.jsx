import React from 'react';

const Categories = () => {
  const categories = [
    { name: "MEN'S", desc: "Industrial streetwear", image: "/images/category-1.jpg" },
    { name: "WOMEN'S", desc: "Urban aesthetics", image: "/images/category-2.jpg" },
    { name: "ACCESSORIES", desc: "Essential gear", image: "/images/category-3.jpg" }
  ];

  return (
    <section className="py-20" id="studio">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title"><span className="title-bracket">[</span>CURATED<span className="title-bracket">]</span></h2>
          <p className="section-subtitle">COLLECTIONS</p>
          <div className="section-line"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div key={i} className="relative overflow-hidden rounded-lg bg-gray h-[400px] group">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-light">
                <h3 className="text-2xl font-display mb-1">{cat.name}</h3>
                <p className="text-text text-sm">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;