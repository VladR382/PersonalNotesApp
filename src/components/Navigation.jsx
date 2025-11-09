import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";
import useTranslation from "../hooks/useTranslation";

function Navigation() {
  const { user, isAuthenticated, logout } = useAuth();
  const { toggleTheme, theme } = useTheme();
  const { toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getGreeting = () => {
    const name = user?.name || user?.email || "";
    return t("Hello, {name}", { name });
  };

  return (
    <nav className="navigation">
      <h1>{t("Personal Notes App")}</h1>
      <ul>
        {isAuthenticated ? (
          <>
            <li>
              <Link to="/">{t("Home")}</Link>
            </li>
            <li>
              <Link to="/notes">{t("Notes")}</Link>
            </li>
            <li>
              <Link to="/archives">{t("Archives")}</Link>
            </li>
            <li>
              <Link to="/notes/new">{t("Add Note")}</Link>
            </li>

            <li className="greeting-text user-context">{getGreeting()}</li>

            <li>
              <button onClick={toggleTheme} className="theme-toggle-btn" title={t('Theme')}>
                <i className={theme === 'dark' ? "fas fa-sun" : "fas fa-moon"}></i>
              </button>
            </li>
            <li>
              <button onClick={toggleLanguage} className="language-toggle-btn" title="EN/ID">
                <i className="fas fa-language"></i>
              </button>
            </li>

            <li>
              <button onClick={handleLogout} className="logout-btn">
                {t("Logout")}
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/login">{t("Login")}</Link>
            </li>
            <li>
              <Link to="/register">{t("Register")}</Link>
            </li>
            <li>
              <button onClick={toggleTheme} className="theme-toggle-btn" title={t('Theme')}>
                <i className={theme === 'dark' ? "fas fa-sun" : "fas fa-moon"}></i>
              </button>
            </li>
            <li>
              <button onClick={toggleLanguage} className="language-toggle-btn" title="EN/ID">
                <i className="fas fa-language"></i>
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;
