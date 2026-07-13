import React from 'react';

const Testimonials = () => {
  const testimonials = [
    { name: 'SEAN PARKER', title: 'DESIGNER', text: 'The quality is insane. Feels like wearing a piece of art.', image: '/images/user-1.png' },
    { name: 'MIKE SMITH', title: 'ENGINEER', text: 'Best industrial streetwear I\'ve ever bought.', image: '/images/user-2.png' },
    { name: 'MABEL JE', title: 'DEVELOPER', text: 'Shipping was fast and the customer service is top-notch.', image: '/images/user-3.png' }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title"><span className="title-bracket">[</span>VOICES<span className="title-bracket">]</span></h2>
          <p className="section-subtitle">FROM OUR COMMUNITY</p>
          <div className="section-line"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-gray p-6 border border-gray-light hover:border-primary transition-all">
              <p className="text-text italic mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary" />
                <div>
                  <h4 className="text-light">{t.name}</h4>
                  <span className="text-primary text-xs">{t.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;