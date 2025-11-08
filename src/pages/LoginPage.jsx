import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../utils/network-data';
import useInput from '../hooks/useInput';
import useTranslation from '../hooks/useTranslation';

function LoginPage() {
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
    setLoading(true);
    const { error, data } = await login({ email, password });
    setLoading(false);
    
    if (!error) {
      localStorage.setItem('accessToken', data.accessToken);
      navigate('/');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{t('Masuk ke Akun')}</h2>
        <form onSubmit={onSubmitHandler}>
          <div className="form-group">
            <label htmlFor="email">{t('Email')}</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={onEmailChange}
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">{t('Password')}</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={onPasswordChange}
              required
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? t('Memproses...') : t('Masuk')}
          </button>
        </form>
        <p className="auth-link">
          {t('Belum punya akun?')} <Link to="/register">{t('Daftar di sini')}</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;