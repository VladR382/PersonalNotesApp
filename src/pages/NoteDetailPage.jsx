import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/local-data';
import { showFormattedDate } from '../utils';
import Swal from 'sweetalert2';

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
        deleteNote(id);
        Swal.fire(
          'Terhapus!',
          'Catatan telah dihapus.',
          'success'
        ).then(() => {
          navigate('/');
        });
      }
    });
  };

  const handleArchive = () => {
    if (note.archived) {
      unarchiveNote(id);
      Swal.fire(
        'Dikembalikan!',
        'Catatan telah dikembalikan dari arsip.',
        'success'
      );
    } else {
      archiveNote(id);
      Swal.fire(
        'Diarsipkan!',
        'Catatan telah diarsipkan.',
        'success'
      );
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