import React from 'react';
import './Contact.css';
import { MapPin, Phone, Clock, Store } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">Visit <span>Store</span></h2>
        
        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card glass animate-on-scroll delay-100">
              <Store className="info-icon" />
              <h3>Manifest Mukkam</h3>
              <p>Premium Gents Clothing Store</p>
            </div>
            
            <div className="info-card glass animate-on-scroll delay-200">
              <MapPin className="info-icon" />
              <h3>Address</h3>
              <p>Calicut Mukkam Road, near PC junction, Mukkam, Kerala 673602</p>
            </div>
            
            <div className="info-card glass animate-on-scroll delay-300">
              <Clock className="info-icon" />
              <h3>Opening Hours</h3>
              <p>Open Today • Closes 11:00 PM</p>
            </div>
            
            <div className="info-card glass animate-on-scroll delay-400">
              <Phone className="info-icon" />
              <h3>Contact</h3>
              <p>095399 55073</p>
              <a href="tel:09539955073" className="btn btn-primary mt-2">Call Now</a>
            </div>
          </div>
          
          <div className="map-container glass animate-on-scroll delay-200">
            {/* Embedded Google Map iframe based on the address */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3911.9702221297597!2d75.98184617505004!3d11.336111888847847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6452834b17bd9%3A0x64c39bd32e92fc22!2sMANIFEST%20MUKKAM!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Manifest Mukkam Map Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
