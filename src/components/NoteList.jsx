import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const NoteList = ({ refresh }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchNotes = async () => {
    try {
      const response = await api.get('/notes');
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        setDeletingId(id);
        await new Promise(resolve => setTimeout(resolve, 500)); // Wait for animation
        await api.delete(`/notes/${id}`);
        setNotes(notes.filter(note => note._id !== id));
      } catch (error) {
        console.error('Error deleting note:', error);
      } finally {
        setDeletingId(null);
      }
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [refresh]);

  if (loading) {
    return <div className="loading">Loading notes...</div>;
  }

  return (
    <div className="note-list">
      <h2>Your Notes</h2>
      {notes.length === 0 ? (
        <p>No notes yet. Create your first note above!</p>
      ) : (
        <div className="notes-grid">
          {notes.map((note, index) => (
            <div 
              key={note._id} 
              className={`note-card ${deletingId === note._id ? 'deleting' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <div className="note-actions">
                <Link to={`/edit/${note._id}`} className="btn btn-edit">
                  Edit
                </Link>
                <button 
                  onClick={() => deleteNote(note._id)}
                  className="btn btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NoteList;