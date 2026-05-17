import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import './Header.css';

const Header = () => {
  const currentLocation = useLocation(); // Renamed to avoid conflict with global location

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          CodeMaster
        </Link>
        
        <nav className="nav">
          <Link to="/courses" className={`nav-link ${currentLocation.pathname === '/courses' ? 'active' : ''}`}>
            Courses
          </Link>
          <Link to="/progress" className={`nav-link ${currentLocation.pathname === '/progress' ? 'active' : ''}`}>
            My Progress
          </Link>
          <LanguageSelector />
          <div className="auth-buttons">
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/signup" className="signup-btn">Sign Up</Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;