import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';
import { deleteNote, unarchiveNote } from '../utils/network-data';
import Swal from 'sweetalert2';
import useTranslation from '../hooks/useTranslation';

function NoteItemArchived({ note, onDelete, onUnarchive }) {
  const { t } = useTranslation();

  const handleDelete = async (e) => {
    Swal.fire({
      title: t('Yakin?'),
      text: t('Mau dihapus secara permanen?'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: t('Ya, hapus!'),
      cancelButtonText: t('Batal')
    }).then(async (result) => {
      if (result.isConfirmed) {
        const deleteResult = await deleteNote(note.id);
        if (!deleteResult.error) {
          if (onDelete) {
            onDelete(note.id);
          }
          Swal.fire(
            t('Terhapus!'),
            t('Catatan telah dihapus secara permanen.'),
            'success'
          );
        }
      }
    });
  };

  const handleUnarchive = async (e) => {
    const unarchiveResult = await unarchiveNote(note.id);
    if (!unarchiveResult.error) {
      if (onUnarchive) {
        onUnarchive(note.id);
      }
      Swal.fire(
        t('Dikembalikan!'),
        t('Catatan telah dikembalikan dari arsip.'),
        'success'
      );
    }
  };

  return (
    <div className="note-item archived">
      <h3 className="note-item__title"><Link to={`/notes/${note.id}`}>{note.title}</Link></h3>
      <p className="note-item__createdAt">{showFormattedDate(note.createdAt)}</p>
      <p className="note-item__body">{note.body.substring(0, 100)}{note.body.length > 100 ? '...' : ''}</p>
      <div className="note-actions">
        <button onClick={handleDelete} className="delete-btn">{t('Delete')}</button>
        <button onClick={handleUnarchive} className="unarchive-btn">{t('Unarchive')}</button>
      </div>
    </div>
  );
}

export default NoteItemArchived;