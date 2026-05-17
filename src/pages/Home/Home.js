import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  useEffect(() => {
    // Apply theme to body
    document.body.className = isDarkTheme ? 'dark-theme' : 'light-theme';
    
    // Create animated background particles
    const createParticles = () => {
      const bg = document.querySelector('.animated-bg');
      if (!bg) return;

      // Clear existing particles
      bg.innerHTML = '';

      for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.className = 'bg-particle';
        particle.style.cssText = `
          width: ${Math.random() * 200 + 100}px;
          height: ${Math.random() * 200 + 100}px;
          top: ${Math.random() * 100}%;
          left: ${Math.random() * 100}%;
          animation-delay: ${Math.random() * 20}s;
          opacity: ${Math.random() * 0.3 + 0.1};
        `;
        bg.appendChild(particle);
      }
    };

    // Scroll animation observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    // Observe all scroll-animate elements
    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach(el => observer.observe(el));

    createParticles();

    return () => {
      observer.disconnect();
    };
  }, [isDarkTheme]);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  return (
    <div className="home">
      {/* Theme Toggle Button */}
      <button className="theme-toggle" onClick={toggleTheme}>
        <span className="toggle-icon">
          {isDarkTheme ? '☀️' : '🌙'}
        </span>
        <span className="toggle-text">
          {isDarkTheme ? 'Light Mode' : 'Dark Mode'}
        </span>
      </button>

      {/* Animated Background */}
      <div className="animated-bg"></div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Transform Your Learning Journey with AI-Powered Education</h1>
          <p>Experience the future of learning with our immersive platform that adapts to your style. Join 50,000+ students achieving their goals through personalized, interactive courses and real-time mentorship.</p>
          <div className="hero-buttons">
            <Link to="/courses" className="cta-button primary">
              <span>🚀</span>
              Start Free Trial
            </Link>
            <Link to="/signup" className="cta-button secondary">
              <span>🎓</span>
              View Courses
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-elements">
            <div className="floating-card" style={{ width: '160px', height: '160px' }}>
              <div className="card-icon">🤖</div>
              <div className="card-text">AI Mentor</div>
            </div>
            <div className="floating-card" style={{ width: '180px', height: '180px' }}>
              <div className="card-icon">📈</div>
              <div className="card-text">Progress Analytics</div>
            </div>
            <div className="floating-card" style={{ width: '150px', height: '150px' }}>
              <div className="card-icon">🏆</div>
              <div className="card-text">Achievements</div>
            </div>
            <div className="floating-card" style={{ width: '140px', height: '140px', top: '30%', left: '40%' }}>
              <div className="card-icon">👥</div>
              <div className="card-text">Community</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-grid">
          <div className="stat-item scroll-animate">
            <div className="stat-number">50K+</div>
            <div className="stat-label">Active Learners</div>
          </div>
          <div className="stat-item scroll-animate">
            <div className="stat-number">1.2K+</div>
            <div className="stat-label">Expert Courses</div>
          </div>
          <div className="stat-item scroll-animate">
            <div className="stat-number">98.7%</div>
            <div className="stat-label">Success Rate</div>
          </div>
          <div className="stat-item scroll-animate">
            <div className="stat-number">24/7</div>
            <div className="stat-label">AI Support</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="scroll-animate">Why Choose Our Platform?</h2>
          <p className="features-subtitle scroll-animate">
            We've reimagined online education with cutting-edge technology and proven learning methodologies
          </p>
          <div className="features-grid">
            <div className="feature-card scroll-animate">
              <div className="feature-icon">🧠</div>
              <h3>AI-Powered Learning</h3>
              <p>Adaptive learning paths that adjust to your pace and understanding, with intelligent recommendations</p>
            </div>
            <div className="feature-card scroll-animate">
              <div className="feature-icon">🎮</div>
              <h3>Gamified Experience</h3>
              <p>Earn points, badges, and level up as you progress through interactive challenges and quests</p>
            </div>
            <div className="feature-card scroll-animate">
              <div className="feature-icon">📊</div>
              <h3>Real-Time Analytics</h3>
              <p>Detailed insights into your learning patterns with personalized improvement suggestions</p>
            </div>
            <div className="feature-card scroll-animate">
              <div className="feature-icon">🌐</div>
              <h3>Global Network</h3>
              <p>Connect with learners from 150+ countries and learn from industry experts worldwide</p>
            </div>
            <div className="feature-card scroll-animate">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Optimized for any device and connection speed with offline learning capabilities</p>
            </div>
            <div className="feature-card scroll-animate">
              <div className="feature-icon">💼</div>
              <h3>Career Focused</h3>
              <p>Industry-recognized certifications and job placement support upon course completion</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="scroll-animate">Ready to Launch Your Career?</h2>
          <p className="scroll-animate">
            Join the revolution in online education. Start learning with AI-powered courses, expert mentors, 
            and a global community that supports your growth every step of the way.
          </p>
          <Link to="/signup" className="cta-button large scroll-animate">
            <span>🎉</span>
            Start Your Journey Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;