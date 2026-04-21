import React from 'react';
import { useApp } from '../context/AppContext';
import { FlaskConical, Clock, Shield, Home, FileText, ChevronRight, Star } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  const { setCurrentPage } = useApp();

  return (
    <div className="landing">
      {/* NAV */}
      <nav className="landing-nav">
        <div className="nav-logo">
          <div className="logo-icon"><FlaskConical size={20} /></div>
          <span className="logo-text">PathLab</span>
        </div>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#tests">Tests</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <button className="btn-ghost" onClick={() => setCurrentPage('login')}>Login</button>
          <button className="btn-primary" onClick={() => setCurrentPage('login')}>Book a Test</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Trusted by 50,000+ patients
          </div>
          <h1 className="hero-title">
            Fast, Accurate Lab Tests<br />
            <span className="hero-title-accent">at Your Fingertips</span>
          </h1>
          <p className="hero-sub">
            Book diagnostic tests online, get samples collected from home, and
            receive digital reports within 24 hours. Quality healthcare made simple.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary btn-lg" onClick={() => setCurrentPage('login')}>
              Book Test Now
            </button>
            <button className="btn-outline btn-lg" onClick={() => setCurrentPage('login')}>
              View All Tests
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Tests Available</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">24hr</span>
              <span className="stat-label">Report Delivery</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">99%</span>
              <span className="stat-label">Accuracy Rate</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-img-wrapper">
            <div className="hero-img-inner">
              <div className="lab-visual">
                <div className="lab-icon-large"><FlaskConical size={64} /></div>
                <div className="lab-dots">
                  {[...Array(6)].map((_, i) => <div key={i} className="lab-dot" style={{ animationDelay: `${i * 0.3}s` }} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive diagnostic solutions for all your health needs</p>
        </div>
        <div className="services-grid">
          {[
            { icon: <FlaskConical />, title: 'Blood Tests', desc: 'Complete blood count, lipid profile, thyroid tests, and more with accurate results.', color: '#e0f2fe' },
            { icon: <Shield />, title: 'Health Checkups', desc: 'Comprehensive health packages for preventive care and wellness monitoring.', color: '#dcfce7' },
            { icon: <Home />, title: 'Home Collection', desc: 'Convenient sample collection from your home by trained phlebotomists.', color: '#fef3c7' },
            { icon: <FileText />, title: 'Digital Reports', desc: 'Download your reports online instantly as PDF, accessible anytime.', color: '#fce7f3' },
          ].map((s, i) => (
            <div key={i} className="service-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="service-icon" style={{ background: s.color }}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <button className="service-link">Learn more <ChevronRight size={14} /></button>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <div className="section-header">
          <h2>What Patients Say</h2>
          <p>Join thousands of satisfied patients who trust PathLab</p>
        </div>
        <div className="testimonials-grid">
          {[
            { name: 'Priya Sharma', text: 'The home collection was so convenient. Reports arrived in less than 12 hours!', rating: 5 },
            { name: 'Rahul Mehta', text: 'Excellent service and very accurate results. The digital report was easy to read.', rating: 5 },
            { name: 'Anita Singh', text: 'Booked my full body checkup online in minutes. Highly recommend PathLab!', rating: 5 },
          ].map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars">{[...Array(t.rating)].map((_, j) => <Star key={j} size={14} fill="#f59e0b" color="#f59e0b" />)}</div>
              <p>"{t.text}"</p>
              <span className="testimonial-name">— {t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <h2>Ready to take control of your health?</h2>
        <p>Book your first test today and get a special first-time discount.</p>
        <button className="btn-white" onClick={() => setCurrentPage('login')}>Get Started Now</button>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="footer-logo">
          <div className="logo-icon"><FlaskConical size={18} /></div>
          <span className="logo-text">PathLab</span>
        </div>
        <p>© 2026 PathLab Diagnostics. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
