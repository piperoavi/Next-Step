import React, { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [filters, setFilters] = useState({
    query: '',
    cmimi: 'all',
    dhomat: 'all',
    qyteti: 'all'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(filters);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        name="query"
        placeholder="Kërko pronë..."
        className="search-input"
        value={filters.query}
        onChange={handleChange}
      />
      <div className="search-filters">
        <select
          name="cmimi"
          className="filter-select"
          value={filters.cmimi}
          onChange={handleChange}
        >
          <option value="all">Të gjitha çmimet</option>
          <option value="0-50000">0€ - 50,000€</option>
          <option value="50000-100000">50,000€ - 100,000€</option>
          <option value="100000-200000">100,000€ - 200,000€</option>
          <option value="200000+">Mbi 200,000€</option>
        </select>

        <select
          name="dhomat"
          className="filter-select"
          value={filters.dhomat}
          onChange={handleChange}
        >
          <option value="all">Të gjitha dhomat</option>
          <option value="1+1">1+1</option>
          <option value="2+1">2+1</option>
          <option value="3+1">3+1</option>
          <option value="4+">4+ dhoma</option>
        </select>

        <select
          name="qyteti"
          className="filter-select"
          value={filters.qyteti}
          onChange={handleChange}
        >
          <option value="all">Të gjitha qytetet</option>
          <option value="Tiranë">Tiranë</option>
          <option value="Durrës">Durrës</option>
          <option value="Vlorë">Vlorë</option>
          <option value="Sarandë">Sarandë</option>
        </select>

        <button type="submit" className="btn-search">
          Kërko
        </button>
      </div>
    </form>
  );
}