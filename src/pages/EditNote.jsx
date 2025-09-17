import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import NoteForm from '../components/NoteForm';
import api from '../api';

const EditNote = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await api.get(`/notes/${id}`);
        setNote(response.data);
      } catch (error) {
        console.error('Error fetching note:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const handleNoteUpdated = () => {
    navigate('/');
  };

  if (loading) {
    return <div className="loading">Loading note...</div>;
  }

  if (!note) {
    return (
      <div className="error">
        <h2>Note not found</h2>
        <Link to="/" className="btn">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="edit-note">
      <div className="header">
        <h1>Edit Note</h1>
        <Link to="/" className="btn btn-secondary">Back to Home</Link>
      </div>
      <NoteForm 
        initialNote={note}
        onNoteUpdated={handleNoteUpdated}
      />
    </div>
  );
};

export default EditNote;