import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import useTranslation from '../hooks/useTranslation';

function Navigation() {
  const { user, isAuthenticated, logout } = useAuth();
  const { toggleTheme } = useTheme();
  const { toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getGreeting = () => {
    const name = user?.name || user?.email || '';
    return t('Hello, {name}', { name });
  };

  return (
    <nav className="navigation">
      <h1>{t('Personal Notes App')}</h1>
      <ul>
        {isAuthenticated ? (
          <>
            <li><Link to="/">{t('Home')}</Link></li>
            <li><Link to="/notes">{t('Notes')}</Link></li>
            <li><Link to="/archives">{t('Archives')}</Link></li>
            <li><Link to="/notes/new">{t('Add Note')}</Link></li>
            <li className="auth-user">{getGreeting()}</li>
            <li><button onClick={toggleTheme} className="theme-toggle-btn">{t('Theme')}</button></li>
            <li><button onClick={toggleLanguage} className="language-toggle-btn">EN/ID</button></li>
            <li><button onClick={handleLogout} className="logout-btn">{t('Logout')}</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">{t('Login')}</Link></li>
            <li><Link to="/register">{t('Register')}</Link></li>
            <li><button onClick={toggleTheme} className="theme-toggle-btn">{t('Theme')}</button></li>
            <li><button onClick={toggleLanguage} className="language-toggle-btn">EN/ID</button></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;