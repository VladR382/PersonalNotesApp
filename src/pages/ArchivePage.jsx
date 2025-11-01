import React, { useState, useEffect } from 'react';
import { getArchivedNotes } from '../utils/local-data';
import NoteItemArchived from '../components/NoteItemArchived';

function ArchivePage() {
  const [archivedNotes, setArchivedNotes] = useState([]);

  const refreshArchivedNotes = () => {
    setArchivedNotes(getArchivedNotes());
  };

  useEffect(() => {
    refreshArchivedNotes();
  }, []);

  const handleDelete = (id) => {
    refreshArchivedNotes();
  };

  const handleUnarchive = (id) => {
    refreshArchivedNotes();
  };

  return (
    <div className="archive-page">
      <h2>Archived Notes</h2>
      {archivedNotes.length > 0 ? (
        <div className="notes-grid">
          {archivedNotes.map(note => (
            <NoteItemArchived 
              key={note.id} 
              note={note} 
              onDelete={handleDelete} 
              onUnarchive={handleUnarchive} 
            />
          ))}
        </div>
      ) : (
        <p className="empty-message">Arsip kosong</p>
      )}
    </div>
  );
}

export default ArchivePage;