import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getActiveNotes, getArchivedNotes } from '../utils/network-data';
import NoteItem from '../components/NoteItem';
import useTranslation from '../hooks/useTranslation';

function HomePage() {
  const [activeNotes, setActiveNotes] = useState([]);
  const [archivedNotesCount, setArchivedNotesCount] = useState(0);
  const [activeNotesCount, setActiveNotesCount] = useState(0);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const refreshData = async () => {
    setLoading(true);
    
    const activeNotesResult = await getActiveNotes();
    const archivedNotesResult = await getArchivedNotes();
    
    if (!activeNotesResult.error) {
      // Urutkan catatan berdasarkan createdAt (terbaru terlebih dahulu) dan ambil 3 teratas
      const sortedActiveNotes = activeNotesResult.data
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);

      setActiveNotes(sortedActiveNotes);
      setActiveNotesCount(activeNotesResult.data.length);
    }
    
    if (!archivedNotesResult.error) {
      setArchivedNotesCount(archivedNotesResult.data.length);
    }
    
    setLoading(false);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleDelete = (id) => {
    refreshData();
  };

  const handleArchive = (id) => {
    refreshData();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/notes?search=${encodeURIComponent(search)}`);
    }
  };

  if (loading) {
    return <div className="loading">{t('Memuat data...')}</div>;
  }

  return (
    <div className="dashboard-page">
      <h1>{t('Dashboard Catatan')}</h1>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{t('Kamu punya {count} Catatan aktip', { count: activeNotesCount })}</h3>
        </div>
        <div className="stat-card">
          <h3>{t('Kamu punya {count} Arsip Catatan', { count: archivedNotesCount })}</h3>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/notes/new" className="dashboard-cta">
          {t('Tambah Catatan Baru')}
        </Link>
      </div>

      <div className="dashboard-search">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder={t('Coba cari catatan kamu...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            {t('Cari')}
          </button>
        </form>
      </div>

      <section className="recent-notes">
        <h2>{t('Catatan terbaru')}</h2>
        {activeNotes.length > 0 ? (
          <div className="notes-grid">
            {activeNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={handleDelete}
                onArchive={handleArchive}
              />
            ))}
          </div>
        ) : (
          <p>{t('Belum ada catatan aktip.')}</p>
        )}
      </section>
    </div>
  );
}

export default HomePage;