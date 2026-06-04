import React from 'react';
import './Collections.css';
import brand1 from '../assets/brand_1.png';
import brand2 from '../assets/brand_2.png';
import brand3 from '../assets/brand_3.png';

const brands = [
  { name: "Allen Solly", image: brand1 },
  { name: "Louis Philippe", image: brand2 },
  { name: "Peter England", image: brand3 },
  { name: "Van Heusen", image: brand1 },
  { name: "Clarks", image: "https://images.unsplash.com/photo-1614252233594-825553b47bd2?auto=format&fit=crop&q=80&w=600" },
  { name: "Birkenstock", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=600" },
  { name: "Arrow", image: brand2 },
  { name: "Raymond", image: brand3 }
];

const Collections = () => {
  return (
    <section id="collections" className="section collections-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">Premium <span>Collections</span></h2>
        <p className="collections-subtitle animate-on-scroll delay-100">
          We house a great selection of top-tier brands. Discover premium-quality clothing and footwear tailored to perfection.
        </p>
        
        <div className="brands-grid">
          {brands.map((brand, index) => (
            <div 
              key={index} 
              className={`brand-card glass animate-on-scroll delay-${(index % 4 + 1) * 100}`}
              style={{ backgroundImage: `url(${brand.image})` }}
            >
              <div className="brand-overlay"></div>
              <h3>{brand.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
