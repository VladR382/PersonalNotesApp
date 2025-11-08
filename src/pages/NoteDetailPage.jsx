import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { showFormattedDate } from '../utils';
import Swal from 'sweetalert2';
import useTranslation from '../hooks/useTranslation';

function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true);
      const result = await getNote(id);
      if (!result.error) {
        setNote(result.data);
      } else {
        // Jika catatan tidak ditemukan, arahkan ke 404
        navigate("/not-found", { replace: true });
      }
      setLoading(false);
    };

    fetchNote();
  }, [id, navigate]);

  const handleDelete = async () => {
    Swal.fire({
      title: t('Yakin?'),
      text: t('Mau diapus ajah enih?'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: t('Ya, hapus!'),
      cancelButtonText: t('Batal')
    }).then(async (result) => {
      if (result.isConfirmed) {
        const deleteResult = await deleteNote(id);
        if (!deleteResult.error) {
          Swal.fire(
            t('Terhapus!'),
            t('Catatan telah dihapus.'),
            'success'
          ).then(() => {
            navigate('/');
          });
        }
      }
    });
  };

  const handleArchive = async () => {
    let result;
    if (note.archived) {
      result = await unarchiveNote(id);
      if (!result.error) {
        Swal.fire(
          t('Dikembalikan!'),
          t('Catatan telah dikembalikan dari arsip.'),
          'success'
        );
      }
    } else {
      result = await archiveNote(id);
      if (!result.error) {
        Swal.fire(
          t('Diarsipkan!'),
          t('Catatan telah diarsipkan.'),
          'success'
        );
      }
    }
    
    if (!result.error) {
      // Refresh the note data
      const updatedNoteResult = await getNote(id);
      if (!updatedNoteResult.error) {
        setNote(updatedNoteResult.data);
      }
    }
  };

  if (loading || !note) {
    return <div className="loading">{t('Memuat data...')}</div>;
  }

  return (
    <div className="note-detail-page">
      <div className="note-detail-header">
        <Link to="/">{t('← Balik')}</Link>
      </div>
      <h1>{note.title}</h1>
      <p className="note-date">{showFormattedDate(note.createdAt)}</p>
      <div className="note-body">
        {note.body}
      </div>
      <div className="note-actions">
        <button onClick={handleDelete} className="delete-btn">{t('Delete')}</button>
        <button onClick={handleArchive} className="archive-btn">
          {note.archived ? t('Unarchive') : t('Archive')}
        </button>
      </div>
    </div>
  );
}

export default NoteDetailPage;