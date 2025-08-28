import React from 'react';
import './About.css';

const About = () => {
  const stats = [
    { number: '10+', label: 'Yillik tajriba' },
    { number: '50,000+', label: 'Mamnun mijozlar' },
    { number: '100+', label: 'Brendlar' },
    { number: '24/7', label: 'Qo\'llab-quvvatlash' }
  ];

  const team = [
    {
      id: 1,
      name: 'Akmal Karimov',
      position: 'Bosh direktor',
      image: '/placeholder.svg?height=300&width=300',
      description: 'Maishiy texnika sohasida 15 yillik tajribaga ega'
    },
    {
      id: 2,
      name: 'Nilufar Tosheva',
      position: 'Savdo bo\'limi rahbari',
      image: '/placeholder.svg?height=300&width=300',
      description: 'Mijozlar bilan ishlash bo\'yicha mutaxassis'
    },
    {
      id: 3,
      name: 'Bobur Aliyev',
      position: 'Texnik xizmat rahbari',
      image: '/placeholder.svg?height=300&width=300',
      description: 'Texnik xizmat ko\'rsatish bo\'yicha ekspert'
    }
  ];

  return (
    <div className="about fade-in">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>GARAND Haqida</h1>
              <p>
                2014 yildan beri biz Toshkent aholisiga sifatli maishiy texnika 
                va professional xizmat ko'rsatib kelmoqdamiz. Bizning maqsadimiz - 
                har bir uyni zamonaviy va qulay qilish.
              </p>
            </div>
            <div className="hero-image">
              <img 
                src="/placeholder.svg?height=400&width=600" 
                alt="GARAND do'koni" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card slide-in">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Bizning Missiyamiz</h2>
              <p>
                GARAND savdo markazi sifatida bizning asosiy maqsadimiz - 
                mijozlarimizga eng yaxshi maishiy texnika va professional 
                xizmatni taqdim etish. Biz har doim sifat, ishonchlilik 
                va mijozlar mamnunligini birinchi o'ringa qo'yamiz.
              </p>
              <div className="mission-points">
                <div className="mission-point">
                  <i className="fas fa-check-circle"></i>
                  <span>Faqat original va sifatli mahsulotlar</span>
                </div>
                <div className="mission-point">
                  <i className="fas fa-check-circle"></i>
                  <span>Professional maslahat va xizmat</span>
                </div>
                <div className="mission-point">
                  <i className="fas fa-check-circle"></i>
                  <span>Raqobatbardosh narxlar</span>
                </div>
                <div className="mission-point">
                  <i className="fas fa-check-circle"></i>
                  <span>Tez va sifatli yetkazib berish</span>
                </div>
              </div>
            </div>
            <div className="mission-image">
              <img 
                src="/placeholder.svg?height=400&width=500" 
                alt="Bizning jamoamiz" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2>Bizning Jamoa</h2>
          <div className="team-grid">
            {team.map(member => (
              <div key={member.id} className="team-card fade-in">
                <div className="team-image">
                  <img src={member.image || "/placeholder.svg"} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-position">{member.position}</p>
                  <p className="team-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="location-section">
        <div className="container">
          <h2>Bizning Manzil</h2>
          <div className="location-content">
            <div className="location-info">
              <div className="info-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Manzil</h4>
                  <p>Toshkent sh., Amir Temur ko'chasi, 123-uy</p>
                </div>
              </div>
              <div className="info-item">
                <i className="fas fa-clock"></i>
                <div>
                  <h4>Ish vaqti</h4>
                  <p>Dushanba - Yakshanba: 9:00 - 21:00</p>
                </div>
              </div>
              <div className="info-item">
                <i className="fas fa-phone"></i>
                <div>
                  <h4>Telefon</h4>
                  <p>+998 (71) 123-45-67</p>
                </div>
              </div>
              <div className="info-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h4>Email</h4>
                  <p>info@garand.uz</p>
                </div>
              </div>
            </div>
            <div className="location-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.5!2d69.2401!3d41.2995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE3JzU4LjIiTiA2OcKwMTQnMjQuNCJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: '15px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GARAND manzili"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
