import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getActiveNotes, getArchivedNotes } from '../utils/local-data';
import NoteItem from '../components/NoteItem';

function HomePage() {
  const [activeNotes, setActiveNotes] = useState([]);
  const [archivedNotesCount, setArchivedNotesCount] = useState(0);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const refreshData = () => {
    const activeNotesData = getActiveNotes();
    const archivedNotesData = getArchivedNotes();

    // Urutkan catatan berdasarkan createdAt (terbaru terlebih dahulu) dan ambil 3 teratas
    const sortedActiveNotes = activeNotesData
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);

    setActiveNotes(sortedActiveNotes);
    setArchivedNotesCount(archivedNotesData.length);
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

  const activeNotesCount = getActiveNotes().length;

  return (
    <div className="dashboard-page">
      <h1>Dashboard Catatan</h1>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Kamu punya {activeNotesCount} Catatan aktip</h3>
        </div>
        <div className="stat-card">
          <h3>Kamu punya {archivedNotesCount} Arsip Catatan</h3>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/notes/new" className="dashboard-cta">
          Tambah Catatan Baru
        </Link>
      </div>

      <div className="dashboard-search">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Coba cari catatan kamu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            Cari
          </button>
        </form>
      </div>

      <section className="recent-notes">
        <h2>Catatan terbaru</h2>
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
          <p>Belum ada catatan aktip.</p>
        )}
      </section>
    </div>
  );
}

export default HomePage;