import React from 'react';
import { Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div className="footer-logo">
                <img src="/nextstepimg.png" alt="Next Step" className="logo-image" />
              </div>
              <span className="footer-brand-text">Next Step</span>
            </div>
            <p className="footer-description">
              Agjencia më e besueshme e pasurive të patundshme
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Navigim</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#teams">Teams</a></li>
              <li><a href="#Ofertat">Ofertat</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            
          </div>
          
          <div className="footer-section">
            <h4>Kontakt</h4>
            <div className="footer-contact">
              <div className="contact-item">
                <Phone size={16} />
                <span>+355 69 123 4567</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>info@nextstep.al</span>
              </div>
              <div className="social-links">
                <a href="#"><Facebook size={20} /></a>
                <a href="#"><Instagram size={20} /></a>
                <a href="#"><Linkedin size={20} /></a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Next Step. Të gjitha të drejtat e rezervuara.</p>
        </div>
      </div>
    </footer>
  );
}