import React, { useState, useEffect } from 'react';
import './LanguageSelector.css';

const LanguageSelector = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isOpen, setIsOpen] = useState(false);

  const languages = {
    en: { name: 'English', flag: '🇺🇸' },
    es: { name: 'Español', flag: '🇪🇸' },
    fr: { name: 'Français', flag: '🇫🇷' },
    de: { name: 'Deutsch', flag: '🇩🇪' },
    hi: { name: 'हिन्दी', flag: '🇮🇳' },
    zh: { name: '中文', flag: '🇨🇳' },
    ja: { name: '日本語', flag: '🇯🇵' }
  };

  useEffect(() => {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
    document.documentElement.lang = savedLanguage;
  }, []);

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    setIsOpen(false);
    localStorage.setItem('preferredLanguage', langCode);
    document.documentElement.lang = langCode;
    
    // Dispatch event for other components to listen to
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: langCode }));
  };

  return (
    <div className="language-selector">
      <button 
        className="language-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="language-flag">{languages[currentLanguage].flag}</span>
        <span className="language-code">{currentLanguage.toUpperCase()}</span>
        <span className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </button>
      
      {isOpen && (
        <div className="language-dropdown">
          {Object.entries(languages).map(([code, language]) => (
            <button
              key={code}
              className={`language-option ${currentLanguage === code ? 'active' : ''}`}
              onClick={() => handleLanguageChange(code)}
            >
              <span className="language-flag">{language.flag}</span>
              <span className="language-name">{language.name}</span>
              {currentLanguage === code && <span className="checkmark">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;