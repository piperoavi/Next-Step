import React from 'react';
import { Link } from 'react-router-dom';
import ofertatData from './data/offers';
import pic1 from './assets/pic1.webp'

export default function PropertiesSection() {
  const featured = ofertatData.slice(0, 3);

  return (
    <section className="properties-section">
      <div className="container">
        <h2 className="section-title">Oferta të fundme</h2>

        <div className="ofertat-grid" style={{margin: '0', padding: '0'}}>
          {featured.map((oferta) => (
            <div key={oferta.id} className="oferta-card">
              <img src={pic1} alt={oferta.title} className="oferta-image" />
              <div className="oferta-content">
                <h3 className="oferta-title">{oferta.title}</h3>
                <p className="oferta-details">{oferta.details}</p>
                <div className="oferta-price-container">
                  <span className="oferta-price">{oferta.price}</span>
                  <span className="oferta-discount">{oferta.discount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
          <Link to="/ofertat" className="btn-primary see-more-btn">Shiko më shumë</Link>
        </div>
      </div>
    </section>
  );
}