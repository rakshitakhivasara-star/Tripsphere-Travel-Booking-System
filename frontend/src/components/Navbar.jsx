import { useState, useEffect } from 'react';
import './Navbar.css';
import { useLanguage } from '../context/LanguageContext';

import NotificationDropdown from './NotificationDropdown';

const Navbar = ({ user, onLoginClick, onLogout, onProfileClick, onAdminClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const { language, t, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#" className="logo title-font">
          Trip<span className="text-primary">Sphere</span>
        </a>

        <ul className="nav-links">
          <li><a href="#destinations" className="nav-link">{t('destinations')}</a></li>
          <li><a href="#tours" className="nav-link">{t('tours')}</a></li>
          <li><a href="#hotels" className="nav-link">{t('hotels')}</a></li>
          <li><a href="#blog" className="nav-link">{t('blog')}</a></li>
        </ul>

        <div className="nav-actions">
          <div className="lang-selector">
            <button className={`lang-btn ${language === 'en' ? 'active' : ''}`} onClick={() => toggleLanguage('en')}>EN</button>
            <span className="divider">|</span>
            <button className={`lang-btn ${language === 'hi' ? 'active' : ''}`} onClick={() => toggleLanguage('hi')}>HI</button>
          </div>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#fff' }}>
              {user.role === 'admin' && (
                <button
                  onClick={onAdminClick}
                  style={{ background: '#3b82f6', border: 'none', color: '#fff', fontWeight: '600', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Admin
                </button>
              )}
              <NotificationDropdown user={user} />
              <button
                onClick={onProfileClick}
                style={{ background: 'transparent', border: 'none', color: '#fff', fontWeight: '600', cursor: 'pointer', transition: '0.3s' }}
                onMouseOver={(e) => e.target.style.color = '#FBBF24'}
                onMouseOut={(e) => e.target.style.color = '#fff'}
              >
                Hi, {user.name.split(' ')[0]} ▾
              </button>
              <button className="btn-signin" onClick={onLogout} style={{ color: '#FBBF24' }}>Logout</button>
            </div>
          ) : (
            <button className="btn-signin" onClick={onLoginClick}>Sign In</button>
          )}
          <button className="btn-primary" onClick={() => window.location.href = '#flights'}>Book Now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
