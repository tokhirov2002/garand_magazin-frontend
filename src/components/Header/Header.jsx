import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <h1>GARAND</h1>
            <span>Maishiy Texnika</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              Bosh sahifa
            </Link>
            <Link to="/products" className={`nav-link ${isActive('/products')}`}>
              Mahsulotlar
            </Link>
            <Link to="/promotions" className={`nav-link ${isActive('/promotions')}`}>
              Chegirmalar
            </Link>
            <Link to="/about" className={`nav-link ${isActive('/about')}`}>
              Biz haqimizda
            </Link>
            <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>
              Kontaktlar
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`nav-mobile ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Bosh sahifa
          </Link>
          <Link 
            to="/products" 
            className={`nav-link ${isActive('/products')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Mahsulotlar
          </Link>
          <Link 
            to="/promotions" 
            className={`nav-link ${isActive('/promotions')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Chegirmalar
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Biz haqimizda
          </Link>
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Kontaktlar
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
