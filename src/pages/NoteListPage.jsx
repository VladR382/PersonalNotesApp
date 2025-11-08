import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getActiveNotes } from '../utils/network-data';
import NoteItem from '../components/NoteItem';
import useTranslation from '../hooks/useTranslation';

function NoteListPage() {
  const [notes, setNotes] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  const refreshNotes = async () => {
    setLoading(true);
    const activeNotesResult = await getActiveNotes();
    
    if (!activeNotesResult.error) {
      if (search) {
        const filteredNotes = activeNotesResult.data.filter(note =>
          note.title.toLowerCase().includes(search.toLowerCase())
        );
        setNotes(filteredNotes);
      } else {
        setNotes(activeNotesResult.data);
      }
    }
    
    setLoading(false);
  };

  useEffect(() => {
    refreshNotes();
  }, [search]);

  const handleDelete = (id) => {
    refreshNotes();
  };

  const handleArchive = (id) => {
    refreshNotes();
  };

  const handleSearch = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);
    setSearchParams(keyword ? { search: keyword } : {});
  };

  if (loading) {
    return <div className="loading">{t('Memuat data...')}</div>;
  }

  return (
    <div className="note-list-page">
      <h2>{t('Catatan Aktip')}</h2>

      <div className="search-container">
        <input
          type="text"
          placeholder={t('Cari judul disini....')}
          value={search}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      {notes.length > 0 ? (
        <div className="notes-grid">
          {notes.map(note => (
            <NoteItem
              key={note.id}
              note={note}
              onDelete={handleDelete}
              onArchive={handleArchive}
            />
          ))}
        </div>
      ) : (
        <p className="empty-message">{t('Belom ada catatan nih')}</p>
      )}
    </div>
  );
}

export default NoteListPage;