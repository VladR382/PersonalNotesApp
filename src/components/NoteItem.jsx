import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';
import { deleteNote, archiveNote } from '../utils/local-data';
import Swal from 'sweetalert2';

function NoteItem({ note, onDelete, onArchive }) {
  const handleDelete = () => {
    Swal.fire({
      title: 'Yakin?',
      text: "Mau diapus ajah enih?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteNote(note.id);
        if (onDelete) {
          onDelete(note.id);
        }
        Swal.fire(
          'Terhapus!',
          'Catatan telah dihapus.',
          'success'
        );
      }
    });
  };

  const handleArchive = () => {
    archiveNote(note.id);
    if (onArchive) {
      onArchive(note.id);
    }
    Swal.fire(
      'Diarsipkan!',
      'Catatan telah diarsipkan.',
      'success'
    );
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