import React, { useState, useEffect } from 'react';
import { getArchivedNotes } from '../utils/network-data';
import NoteItemArchived from '../components/NoteItemArchived';
import useTranslation from '../hooks/useTranslation';

function ArchivePage() {
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  const refreshArchivedNotes = async () => {
    setLoading(true);
    const archivedNotesResult = await getArchivedNotes();
    
    if (!archivedNotesResult.error) {
      setArchivedNotes(archivedNotesResult.data);
    }
    
    setLoading(false);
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

  if (loading) {
    return <div className="loading">{t('Memuat data...')}</div>;
  }

  return (
    <div className="archive-page">
      <h2>{t('Arsip Catatan')}</h2>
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
        <p className="empty-message">{t('Arsip kosong')}</p>
      )}
    </div>
  );
}

export default ArchivePage;