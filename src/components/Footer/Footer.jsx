import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <h3>GARAND</h3>
            <p>Maishiy texnika bo'yicha eng yaxshi takliflar va sifatli xizmat</p>
            <div className="social-links">
              <a href="#" className="social-link">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-telegram"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Tezkor havolalar</h4>
            <ul className="footer-links">
              <li><Link to="/">Bosh sahifa</Link></li>
              <li><Link to="/products">Mahsulotlar</Link></li>
              <li><Link to="/promotions">Chegirmalar</Link></li>
              <li><Link to="/about">Biz haqimizda</Link></li>
              <li><Link to="/contact">Kontaktlar</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-section">
            <h4>Kategoriyalar</h4>
            <ul className="footer-links">
              <li><Link to="/products?category=konditsioner">Konditsionerlar</Link></li>
              <li><Link to="/products?category=sovutgich">Sovutgichlar</Link></li>
              <li><Link to="/products?category=kir-yuvish">Kir yuvish mashinalari</Link></li>
              <li><Link to="/products?category=televizor">Televizorlar</Link></li>
              <li><Link to="/products?category=boshqa">Boshqa texnikalar</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Aloqa</h4>
            <div className="contact-info">
              <p>
                <i className="fas fa-phone"></i>
                +998 (71) 123-45-67
              </p>
              <p>
                <i className="fas fa-envelope"></i>
                info@garand.uz
              </p>
              <p>
                <i className="fas fa-map-marker-alt"></i>
                Toshkent sh., Amir Temur ko'chasi, 123
              </p>
              <p>
                <i className="fas fa-clock"></i>
                Har kuni: 9:00 - 21:00
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 GARAND. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
