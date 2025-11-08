import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../utils/network-data';
import useInput from '../hooks/useInput';
import useTranslation from '../hooks/useTranslation';

function RegisterPage() {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
    if (password !== confirmPassword) {
      alert(t('Password dan konfirmasi password tidak cocok'));
      return;
    }
    
    setLoading(true);
    const { error } = await register({ name, email, password });
    setLoading(false);
    
    if (!error) {
      alert(t('Registrasi berhasil! Silakan login.'));
      navigate('/login');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{t('Buat Akun Baru')}</h2>
        <form onSubmit={onSubmitHandler}>
          <div className="form-group">
            <label htmlFor="name">{t('Nama')}</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={onNameChange}
              required
              disabled={loading}
            />
          </div>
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
              minLength="6"
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">{t('Konfirmasi Password')}</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={onConfirmPasswordChange}
              required
              minLength="6"
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn-register" disabled={loading}>
            {loading ? t('Memproses...') : t('Daftar')}
          </button>
        </form>
        <p className="auth-link">
          {t('Sudah punya akun?')} <Link to="/login">{t('Masuk di sini')}</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;