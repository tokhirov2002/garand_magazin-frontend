import React from 'react';
import { promotionsData } from '../../data/promotionsData';
import './Promotions.css';

const Promotions = () => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('uz-UZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isExpired = (dateString) => {
    return new Date(dateString) < new Date();
  };

  const getDaysLeft = (dateString) => {
    const today = new Date();
    const endDate = new Date(dateString);
    const diffTime = endDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="promotions fade-in">
      <div className="container">
        <div className="promotions-header">
          <h1>Chegirmalar va Aksiyalar</h1>
          <p>Eng yaxshi takliflardan foydalaning va pul tejang!</p>
        </div>

        <div className="promotions-grid">
          {promotionsData.map(promotion => {
            const daysLeft = getDaysLeft(promotion.validUntil);
            const expired = isExpired(promotion.validUntil);

            return (
              <div 
                key={promotion.id} 
                className={`promotion-card slide-in ${expired ? 'expired' : ''}`}
              >
                <div className="promotion-image">
                  <img src={promotion.image || "/placeholder.svg"} alt={promotion.title} />
                  {!expired && daysLeft <= 7 && (
                    <div className="urgency-badge">
                      {daysLeft > 0 ? `${daysLeft} kun qoldi` : 'Bugun tugaydi!'}
                    </div>
                  )}
                  {expired && (
                    <div className="expired-badge">
                      Muddati tugagan
                    </div>
                  )}
                </div>
                
                <div className="promotion-content">
                  <h3 className="promotion-title">{promotion.title}</h3>
                  <p className="promotion-description">{promotion.description}</p>
                  
                  <div className="promotion-details">
                    <div className="promotion-validity">
                      <i className="fas fa-calendar-alt"></i>
                      <span>
                        Amal qilish muddati: {formatDate(promotion.validUntil)}
                      </span>
                    </div>
                    
                    {promotion.discount && (
                      <div className="promotion-discount">
                        <i className="fas fa-percentage"></i>
                        <span>Chegirma: {promotion.discount}%</span>
                      </div>
                    )}
                    
                    {promotion.category && (
                      <div className="promotion-category">
                        <i className="fas fa-tag"></i>
                        <span>Kategoriya: {promotion.category}</span>
                      </div>
                    )}
                  </div>

                  {!expired && (
                    <button className="btn btn-primary promotion-btn">
                      <i className="fas fa-shopping-cart"></i>
                      Foydalanish
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Newsletter Signup */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h2>Yangi chegirmalardan birinchi bo'lib xabardor bo'ling!</h2>
            <p>Email manzilingizni qoldiring va eng yaxshi takliflarni o'tkazib yubormang</p>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Email manzilingizni kiriting..."
                className="newsletter-input"
              />
              <button type="submit" className="btn btn-primary newsletter-btn">
                Obuna bo'lish
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promotions;
