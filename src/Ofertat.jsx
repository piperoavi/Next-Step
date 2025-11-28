import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import ofertatData from './data/offers'
import pic1 from './assets/pic1.webp'
import SearchBar from './components/SearchBar'

function Ofertat() {
  const [filteredOfertat, setFilteredOfertat] = useState(null)
  const location = useLocation()

  const handleSearch = (filters) => {
    const filtered = ofertatData.filter(oferta => {
      if (filters.query) {
        const q = filters.query.toLowerCase()
        if (!oferta.title.toLowerCase().includes(q) && !oferta.details.toLowerCase().includes(q)) {
          return false
        }
      }

      if (filters.qyteti && filters.qyteti !== 'all') {
        if (!oferta.details.toLowerCase().includes(filters.qyteti.toLowerCase())) return false
      }

      if (filters.dhomat && filters.dhomat !== 'all') {
        if (!oferta.details.includes(filters.dhomat)) return false
      }

      if (filters.cmimi && filters.cmimi !== 'all') {
        const priceNum = parseInt(oferta.price.replace(/[^0-9]/g, ''))
        if (filters.cmimi === '0-50000' && !(priceNum <= 50000)) return false
        if (filters.cmimi === '50000-100000' && !(priceNum > 50000 && priceNum <= 100000)) return false
        if (filters.cmimi === '100000-200000' && !(priceNum > 100000 && priceNum <= 200000)) return false
        if (filters.cmimi === '200000+' && !(priceNum > 200000)) return false
      }

      return true
    })

    setFilteredOfertat(filtered)
  }

  // base list after user search (if any)
  let displayOfertat = filteredOfertat || ofertatData

  // If `agent` query param is present (e.g. /ofertat?agent=A.+Ibrahimi), filter by agentName
  const params = new URLSearchParams(location.search)
  const agentQuery = params.get('agent')
  if (agentQuery) {
    // URLSearchParams.get returns decoded value, so compare directly
    displayOfertat = displayOfertat.filter(o => o.agentName === agentQuery)
  }

  return (
    <div>
      <SearchBar onSearch={handleSearch} />

      <div className="ofertat-hero">
        <div className="ofertat-hero-overlay"></div>
        <div className="ofertat-hero-content">
          <h1>Ofertat më të Mira të Pasurive të Paluajtshme</h1>
          <p>Zbuloni mundësitë më të mira të investimit në tregun e pasurive të paluajtshme</p>
          <div className="ofertat-stats">
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Oferta Aktive</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">20%</span>
              <span className="stat-label">Ulje Mesatare</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Klientë të Kënaqur</span>
            </div>
          </div>
        </div>
      </div>

      <div className="ofertat-container">
        <h2 className="ofertat-title">Ofertat Tona të Fundit</h2>
        <div className="ofertat-grid">
          {displayOfertat.map((oferta) => (
            <div key={oferta.id} className="oferta-card">
              <img src={pic1} alt={oferta.title} className="oferta-image" />
              <div className="oferta-content">
                <h3 className="oferta-title">{oferta.title}</h3>
                <p className="oferta-details">{oferta.details}</p>
                <div className="oferta-price-container">
                  <span className="oferta-price">{oferta.price}</span>
                  <span className="oferta-discount">{oferta.discount}</span>
                </div>
                <div className="oferta-agent">
                  <div className="oferta-agent-name">Agjent: {oferta.agentName}</div>
                  <div className="oferta-agent-phone">
                    <a href={`tel:${oferta.agentPhone.replace(/\s+/g, '')}`}>{oferta.agentPhone}</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Contact modal removed */}
    </div>
  )
}

export default Ofertat