import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';
import { deleteNote, unarchiveNote } from '../utils/local-data';
import Swal from 'sweetalert2';

function NoteItemArchived({ note, onDelete, onUnarchive }) {
  const handleDelete = () => {
    Swal.fire({
      title: 'Yakin?',
      text: "Mau dihapus secara permanen?",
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
          'Catatan telah dihapus secara permanen.',
          'success'
        );
      }
    });
  };

  const handleUnarchive = () => {
    unarchiveNote(note.id);
    if (onUnarchive) {
      onUnarchive(note.id);
    }
    Swal.fire(
      'Dikembalikan!',
      'Catatan telah dikembalikan dari arsip.',
      'success'
    );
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