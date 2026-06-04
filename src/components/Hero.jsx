import React from 'react';
import './Hero.css';
import heroBg from '../assets/hero_bg.png';

const Hero = () => {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h3 className="animate-on-scroll">Premium Gents Collection</h3>
        <h1 className="animate-on-scroll delay-100">Elevate Your Style</h1>
        <p className="animate-on-scroll delay-200">
          Discover a curated selection of premium brands and tailored dresses 
          that captivate at first sight. Quality meets fair prices.
        </p>
        <div className="hero-actions animate-on-scroll delay-300">
          <a href="#collections" className="btn btn-primary">Explore Collection</a>
          <a href="#contact" className="btn">Visit Store</a>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
