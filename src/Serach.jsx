import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

export default function SearchSection() {
  const [searchFilters, setSearchFilters] = useState({
    city: '',
    type: 'shitje',
    rooms: '',
    price: ''
  });

  return (
    <section className="search-section">
      <div className="container">
        <h2 className="section-title">Kërkim i shpejtë</h2>
        
        <div className="search-grid">
          <div>
            <input 
              type="text" 
              placeholder="Qyteti"
              className="input-field"
              value={searchFilters.city}
              onChange={(e) => setSearchFilters({...searchFilters, city: e.target.value})}
            />
          </div>
          
          <div className="select-wrapper">
            <select 
              className="select-field"
              value={searchFilters.type}
              onChange={(e) => setSearchFilters({...searchFilters, type: e.target.value})}
            >
              <option value="shitje">Lloji</option>
              <option value="qira">Qira</option>
            </select>
            <ChevronDown className="select-icon" size={20} />
          </div>
          
          <div className="select-wrapper">
            <select 
              className="select-field"
              value={searchFilters.rooms}
              onChange={(e) => setSearchFilters({...searchFilters, rooms: e.target.value})}
            >
              <option value="">Dhoma</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4+">4+</option>
            </select>
            <ChevronDown className="select-icon" size={20} />
          </div>
          
          <div className="select-wrapper">
            <select 
              className="select-field"
              value={searchFilters.price}
              onChange={(e) => setSearchFilters({...searchFilters, price: e.target.value})}
            >
              <option value="">Çmimi</option>
              <option value="0-100k">0 - 100k</option>
              <option value="100k-300k">100k - 300k</option>
              <option value="300k+">300k+</option>
            </select>
            <ChevronDown className="select-icon" size={20} />
          </div>
        </div>
        
        <button className="btn-search">
          <Search size={20} />
          Kërko
        </button>
      </div>
    </section>
  );
}