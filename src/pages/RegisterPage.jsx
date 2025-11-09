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
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const { t } = useTranslation();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
    // Reset messages
    setError('');
    setSuccess('');
    
    // Validasi input
    if (!name || !email || !password || !confirmPassword) {
      setError(t('Semua field harus diisi'));
      return;
    }

    // Validasi nama minimal 3 karakter
    if (name.trim().length < 3) {
      setError(t('Nama minimal 3 karakter'));
      return;
    }

    // Validasi password minimal 6 karakter
    if (password.length < 6) {
      setError(t('Password minimal 6 karakter'));
      return;
    }
    
    // Validasi password match
    if (password !== confirmPassword) {
      setError(t('Password dan konfirmasi password tidak cocok'));
      return;
    }
    
    setLoading(true);
    
    try {
      const { error: registerError } = await register({ name, email, password });
      
      if (!registerError) {
        setSuccess(t('Registrasi berhasil! Silakan login.'));
        
        // Redirect ke login setelah 2 detik
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(t('Registrasi gagal. Email mungkin sudah terdaftar.'));
      }
    } catch (err) {
      console.error('Register error:', err);
      setError(t('Gagal terhubung ke server. Periksa koneksi internet Anda.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{t('Buat Akun Baru')}</h2>
        
        {error && (
          <div className="error-message" style={{
            padding: '10px',
            marginBottom: '15px',
            backgroundColor: '#fee',
            color: '#c33',
            borderRadius: '4px',
            border: '1px solid #fcc'
          }}>
            {error}
          </div>
        )}

        {success && (
          <div className="success-message" style={{
            padding: '10px',
            marginBottom: '15px',
            backgroundColor: '#efe',
            color: '#2a2',
            borderRadius: '4px',
            border: '1px solid #cfc'
          }}>
            {success}
          </div>
        )}

        <form onSubmit={onSubmitHandler}>
          <div className="form-group">
            <label htmlFor="name">{t('Nama')}</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={onNameChange}
              placeholder="Nama lengkap Anda"
              required
              disabled={loading}
              autoComplete="name"
              minLength={3}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">{t('Email')}</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={onEmailChange}
              placeholder="contoh@email.com"
              required
              disabled={loading}
              autoComplete="email"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">{t('Password')}</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={onPasswordChange}
              placeholder="Minimal 6 karakter"
              required
              minLength="6"
              disabled={loading}
              autoComplete="new-password"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">{t('Konfirmasi Password')}</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={onConfirmPasswordChange}
              placeholder="Ketik ulang password"
              required
              minLength="6"
              disabled={loading}
              autoComplete="new-password"
            />
          </div>
          
          <button 
            type="submit" 
            className="btn-register" 
            disabled={loading}
            style={{
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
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