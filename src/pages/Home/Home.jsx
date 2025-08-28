import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const categories = [
    {
      id: 1,
      name: 'Konditsionerlar',
      image: '/placeholder.svg?height=200&width=300',
      link: '/products?category=konditsioner',
      description: 'Eng so\'nggi model konditsionerlar'
    },
    {
      id: 2,
      name: 'Sovutgichlar',
      image: '/placeholder.svg?height=200&width=300',
      link: '/products?category=sovutgich',
      description: 'Zamonaviy sovutgich texnikalari'
    },
    {
      id: 3,
      name: 'Kir yuvish mashinalari',
      image: '/placeholder.svg?height=200&width=300',
      link: '/products?category=kir-yuvish',
      description: 'Yuqori sifatli kir yuvish mashinalari'
    },
    {
      id: 4,
      name: 'Televizorlar',
      image: '/placeholder.svg?height=200&width=300',
      link: '/products?category=televizor',
      description: 'Smart TV va zamonaviy televizorlar'
    }
  ];

  const promotions = [
    {
      id: 1,
      title: '50% gacha chegirma!',
      description: 'Barcha konditsionerlarga katta chegirma',
      image: '/placeholder.svg?height=300&width=600',
      validUntil: '2024-12-31'
    },
    {
      id: 2,
      title: 'Yangi yil aksiyasi',
      description: 'Sovutgichlar uchun maxsus narxlar',
      image: '/placeholder.svg?height=300&width=600',
      validUntil: '2024-12-25'
    }
  ];

  return (
    <div className="home fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>GARAND Savdo Markaziga Xush Kelibsiz!</h1>
            <p>
              Maishiy texnika bo'yicha eng yaxshi takliflar va sifatli xizmat. 
              Bizda siz eng so'nggi model konditsionerlar, sovutgichlar, 
              kir yuvish mashinalari va boshqa texnikalarni topasiz.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                Mahsulotlarni ko'rish
              </Link>
              <Link to="/promotions" className="btn btn-secondary">
                Chegirmalar
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="/placeholder.svg?height=400&width=500" 
              alt="Garand savdo markazi" 
            />
          </div>
        </div>
      </section>

      {/* Promotions Banner */}
      <section className="promotions-banner">
        <div className="container">
          <h2>Eng So'nggi Chegirmalar</h2>
          <div className="promotions-grid">
            {promotions.map(promotion => (
              <div key={promotion.id} className="promotion-card slide-in">
                <img src={promotion.image || "/placeholder.svg"} alt={promotion.title} />
                <div className="promotion-content">
                  <h3>{promotion.title}</h3>
                  <p>{promotion.description}</p>
                  <span className="valid-until">
                    Amal qilish muddati: {new Date(promotion.validUntil).toLocaleDateString('uz-UZ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="promotions-link">
            <Link to="/promotions" className="btn btn-outline">
              Barcha chegirmalarni ko'rish
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <h2>Mahsulot Kategoriyalari</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <Link 
                key={category.id} 
                to={category.link} 
                className="category-card fade-in"
              >
                <div className="category-image">
                  <img src={category.image || "/placeholder.svg"} alt={category.name} />
                  <div className="category-overlay">
                    <span>Ko'rish</span>
                  </div>
                </div>
                <div className="category-content">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Nima uchun GARAND?</h2>
          <div className="features-grid">
            <div className="feature-card slide-in">
              <div className="feature-icon">
                <i className="fas fa-medal"></i>
              </div>
              <h3>Sifatli Mahsulotlar</h3>
              <p>Faqat taniqli brendlarning original mahsulotlari</p>
            </div>
            <div className="feature-card slide-in">
              <div className="feature-icon">
                <i className="fas fa-shipping-fast"></i>
              </div>
              <h3>Tez Yetkazib Berish</h3>
              <p>Toshkent bo'ylab 24 soat ichida yetkazib berish</p>
            </div>
            <div className="feature-card slide-in">
              <div className="feature-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Kafolat Xizmati</h3>
              <p>Barcha mahsulotlarga rasmiy kafolat va xizmat ko'rsatish</p>
            </div>
            <div className="feature-card slide-in">
              <div className="feature-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>24/7 Qo'llab-quvvatlash</h3>
              <p>Har qanday savolingiz bo'yicha yordam</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
