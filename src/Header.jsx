import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isOfertaPage = location.pathname === '/ofertat';

  return (
    <header>
      <div className="header-container">
        <div className="logo-container">
          <img src="/nextstepimg.png" alt="Next Step" className="logo-image" />
          <span className="logo-text">Next Step</span>
        </div>
        <nav>
          {isOfertaPage ? (
            <>
              <Link to="/">Home</Link>
            </>
          ) : (
            <>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
              <a href="#teams">Teams</a>
              <Link to="/ofertat">Ofertat</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}