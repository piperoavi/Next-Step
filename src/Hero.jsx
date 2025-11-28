import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <img 
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920" 
          alt="Buildings"
        />
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Gjej shtëpinë e<br />ëndrrave me ne.
          </h1>
          <div className="hero-buttons">
            <button 
              className="btn-primary"
              onClick={() => navigate('/ofertat')}
            >
              Shiko ofertat
            </button>
            {/* Contact button removed per request */}
          </div>
        </div>
      </div>
    </section>
  );
}