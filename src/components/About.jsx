import React from 'react';
import './About.css';
import suitModel from '../assets/suit_model.png';
import clothingDetails from '../assets/clothing_details.png';
import { Star, Shield, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">About <span>Manifest</span></h2>
        
        <div className="about-grid">
          <div className="about-content animate-on-scroll">
            <h3 className="about-subtitle">The True Worth of Premium Fashion</h3>
            <p>
              Located in the heart of Mukkam, Kerala, MANIFEST MUKKAM is your premier destination for high-end gents fashion. We believe in providing premium-quality dresses at a price that reflects their true worth.
            </p>
            <p>
              Our carefully curated selection of top-tier brands ensures that every piece you choose is top-notch. With an interior design that captivates at first sight, your shopping experience will be as luxurious as the clothes we offer.
            </p>
            
            <div className="features">
              <div className="feature animate-on-scroll delay-100">
                <div className="feature-icon"><Star /></div>
                <div className="feature-text">
                  <h4>Top-Notch Quality</h4>
                  <p>Uncompromising quality in every thread.</p>
                </div>
              </div>
              <div className="feature animate-on-scroll delay-200">
                <div className="feature-icon"><Shield /></div>
                <div className="feature-text">
                  <h4>Great Brands</h4>
                  <p>A diverse selection of premium labels.</p>
                </div>
              </div>
              <div className="feature animate-on-scroll delay-300">
                <div className="feature-icon"><TrendingUp /></div>
                <div className="feature-text">
                  <h4>Fair Value</h4>
                  <p>Exceptional fashion that is definitely worth it.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-images">
            <div className="img-container main-img animate-on-scroll">
              <img src={suitModel} alt="Premium Suit" />
            </div>
            <div className="img-container sub-img animate-on-scroll delay-200">
              <img src={clothingDetails} alt="Clothing Details" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
