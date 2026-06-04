import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand animate-on-scroll">
            <h2>MANIFEST <span>MUKKAM</span></h2>
            <p>Premium quality dresses at a price that reflects their true worth.</p>
            <div className="social-links">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Twitter">X</a>
            </div>
          </div>
          
          <div className="footer-links animate-on-scroll delay-100">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#collections">Brands</a></li>
              <li><a href="#reviews">Reviews</a></li>
            </ul>
          </div>
          
          <div className="footer-contact animate-on-scroll delay-200">
            <h3>Support</h3>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom animate-on-scroll delay-300">
          <p>&copy; {new Date().getFullYear()} MANIFEST MUKKAM. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
