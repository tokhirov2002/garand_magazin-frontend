import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Bu yerda backend bilan bog'lanish kodi bo'ladi
    // Hozircha faqat frontend qismi
    setTimeout(() => {
      alert('Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Manzil',
      details: ['Toshkent sh., Amir Temur ko\'chasi, 123-uy', 'Chilonzor tumani']
    },
    {
      icon: 'fas fa-phone',
      title: 'Telefon',
      details: ['+998 (71) 123-45-67', '+998 (90) 123-45-67']
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      details: ['info@garand.uz', 'support@garand.uz']
    },
    {
      icon: 'fas fa-clock',
      title: 'Ish vaqti',
      details: ['Dushanba - Yakshanba', '9:00 - 21:00']
    }
  ];

  const socialLinks = [
    { icon: 'fab fa-facebook', name: 'Facebook', url: '#' },
    { icon: 'fab fa-instagram', name: 'Instagram', url: '#' },
    { icon: 'fab fa-telegram', name: 'Telegram', url: '#' },
    { icon: 'fab fa-youtube', name: 'YouTube', url: '#' }
  ];

  return (
    <div className="contact fade-in">
      <div className="container">
        <div className="contact-header">
          <h1>Biz bilan bog'laning</h1>
          <p>Savollaringiz bormi? Biz sizga yordam berishga tayyormiz!</p>
        </div>

        <div className="contact-content">
          {/* Contact Info */}
          <div className="contact-info">
            <h2>Aloqa ma'lumotlari</h2>
            <div className="contact-cards">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-card slide-in">
                  <div className="contact-icon">
                    <i className={info.icon}></i>
                  </div>
                  <div className="contact-details">
                    <h3>{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="social-section">
              <h3>Ijtimoiy tarmoqlarda kuzating</h3>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index} 
                    href={social.url} 
                    className="social-link"
                    title={social.name}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <h2>Xabar yuborish</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Ism *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Ismingizni kiriting"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Telefon</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+998 (90) 123-45-67"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Mavzu *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Mavzuni tanlang</option>
                    <option value="product-inquiry">Mahsulot haqida savol</option>
                    <option value="technical-support">Texnik yordam</option>
                    <option value="warranty">Kafolat masalasi</option>
                    <option value="delivery">Yetkazib berish</option>
                    <option value="other">Boshqa</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Xabar *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  placeholder="Xabaringizni yozing..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className={`btn btn-primary submit-btn ${isSubmitting ? 'loading' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner"></div>
                    Yuborilmoqda...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    Xabar yuborish
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <h2>Bizning joylashuvimiz</h2>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.5!2d69.2401!3d41.2995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE3JzU4LjIiTiA2OcKwMTQnMjQuNCJF!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: '15px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GARAND manzili"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
