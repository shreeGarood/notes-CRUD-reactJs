import { useState } from 'react';
import api from '../api';

const NoteForm = ({ onNoteAdded, initialNote = null, onNoteUpdated }) => {
  const [title, setTitle] = useState(initialNote?.title || '');
  const [content, setContent] = useState(initialNote?.content || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (initialNote) {
        await api.put(`/notes/${initialNote._id}`, { title, content });
        if (onNoteUpdated) onNoteUpdated();
      } else {
        await api.post('/notes', { title, content });
        setTitle('');
        setContent('');
        if (onNoteAdded) onNoteAdded();
      }
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Enter note title"
        />
      </div>
      <div className="form-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          placeholder="Enter note content"
          rows="5"
        />
      </div>
      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Saving...' : (initialNote ? 'Update Note' : 'Add Note')}
      </button>
    </form>
  );
};

export default NoteForm;