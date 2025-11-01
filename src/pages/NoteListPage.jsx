import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getActiveNotes, getArchivedNotes } from '../utils/local-data';
import NoteItem from '../components/NoteItem';

function NoteListPage() {
  const [notes, setNotes] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');

  const refreshNotes = () => {
    const activeNotes = getActiveNotes();
    if (search) {
      const filteredNotes = activeNotes.filter(note =>
        note.title.toLowerCase().includes(search.toLowerCase())
      );
      setNotes(filteredNotes);
    } else {
      setNotes(activeNotes);
    }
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

  return (
    <div className="note-list-page">
      <h2>Catatan Aktip</h2>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="Cari judul disini...."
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
        <p className="empty-message">Belom ada catatan nih</p>
      )}
    </div>
  );
}

export default NoteListPage;