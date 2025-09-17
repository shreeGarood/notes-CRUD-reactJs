import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import EditNote from './pages/EditNote';
import ParticleBackground from './components/ParticleBackground';
import HorizonBorder from './components/HorizonBorder';
import './App.css';

function App() {
  return (
    <Router>
      <ParticleBackground />
      <HorizonBorder />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/edit/:id" element={<EditNote />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;