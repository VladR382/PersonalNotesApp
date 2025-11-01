import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/local-data';
import { showFormattedDate } from '../utils';

function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);

  useEffect(() => {
    const foundNote = getNote(id);
    if (foundNote) {
      setNote(foundNote);
    } else {
      // Jika catatan tidak ditemukan, arahkan ke 404
      navigate("/not-found", { replace: true });
    }
  }, [id, navigate]);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(id);
      navigate('/');
    }
  };

  const handleArchive = () => {
    if (note.archived) {
      unarchiveNote(id);
    } else {
      archiveNote(id);
    }
    // Segarkan data catatan
    const updatedNote = getNote(id);
    setNote(updatedNote);
  };

  if (!note) {
    return <div>Loading...</div>;
  }

  return (
    <div className="note-detail-page">
      <div className="note-detail-header">
        <Link to="/">← Balik </Link>
      </div>
      <h1>{note.title}</h1>
      <p className="note-date">{showFormattedDate(note.createdAt)}</p>
      <div className="note-body">
        {note.body}
      </div>
      <div className="note-actions">
        <button onClick={handleDelete} className="delete-btn">Delete</button>
        <button onClick={handleArchive} className="archive-btn">
          {note.archived ? 'Unarchive' : 'Archive'}
        </button>
      </div>
    </div>
  );
}

export default NoteDetailPage;