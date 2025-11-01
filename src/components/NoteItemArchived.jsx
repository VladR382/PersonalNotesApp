import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';
import { deleteNote, unarchiveNote } from '../utils/local-data';

function NoteItemArchived({ note, onDelete, onUnarchive }) {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(note.id);
      if (onDelete) {
        onDelete(note.id);
      }
    }
  };

  const handleUnarchive = () => {
    unarchiveNote(note.id);
    if (onUnarchive) {
      onUnarchive(note.id);
    }
  };

  return (
    <div className="note-item archived">
      <h3><Link to={`/notes/${note.id}`}>{note.title}</Link></h3>
      <p className="note-date">{showFormattedDate(note.createdAt)}</p>
      <p className="note-body">{note.body.substring(0, 100)}{note.body.length > 100 ? '...' : ''}</p>
      <div className="note-actions">
        <button onClick={handleDelete} className="delete-btn">Delete</button>
        <button onClick={handleUnarchive} className="unarchive-btn">Unarchive</button>
      </div>
    </div>
  );
}

export default NoteItemArchived;