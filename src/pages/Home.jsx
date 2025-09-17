import { useState } from 'react';
import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';

const Home = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleNoteAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="home">
      <div className="premium-header">
        <h1>My Notes</h1>
        <p className="subtitle">Capture your thoughts with style</p>
      </div>
      <div className="add-note-section">
        <h2>Create New Note</h2>
        <NoteForm onNoteAdded={handleNoteAdded} />
      </div>
      <NoteList refresh={refreshTrigger} />
    </div>
  );
};

export default Home;