import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/network-data';
import useTranslation from '../hooks/useTranslation';

function NoteFormPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title.trim() && body.trim()) {
      setLoading(true);
      const result = await addNote({ title, body });
      setLoading(false);
      
      if (!result.error) {
        navigate('/');
      }
    }
  };

  return (
    <div className="note-form-page">
      <h2>{t('Tambah Catatan Baru')}</h2>
      <form onSubmit={handleSubmit} className="note-form">
        <div className="form-group">
          <label htmlFor="title">{t('Judul')}:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t('Judul Catatan Kamu')}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="body">{t('Isi')}:</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={t('Tulis Isinya disini......')}
            rows="10"
            required
          />
        </div>
        <button 
          type="submit" 
          className="submit-btn" 
          disabled={loading}
        >
          {loading ? t('Memproses...') : t('Simpan Note')}
        </button>
      </form>
    </div>
  );
}

export default NoteFormPage;