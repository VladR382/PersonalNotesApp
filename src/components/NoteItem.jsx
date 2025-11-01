import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';
import { deleteNote, archiveNote } from '../utils/local-data';

function NoteItem({ note, onDelete, onArchive }) {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(note.id);
      if (onDelete) {
        onDelete(note.id);
      }
    }
  };

  const handleArchive = () => {
    archiveNote(note.id);
    if (onArchive) {
      onArchive(note.id);
    }
  };

  return (
    <div className="note-item">
      <h3><Link to={`/notes/${note.id}`}>{note.title}</Link></h3>
      <p className="note-date">{showFormattedDate(note.createdAt)}</p>
      <p className="note-body">{note.body.substring(0, 100)}{note.body.length > 100 ? '...' : ''}</p>
      <div className="note-actions">
        <button onClick={handleDelete} className="delete-btn">Delete</button>
        <button onClick={handleArchive} className="archive-btn">Archive</button>
      </div>
    </div>
  );
}

export default NoteItem;