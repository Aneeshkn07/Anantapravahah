import { Routes, Route, Link } from 'react-router-dom';
import { FaBook, FaPalette } from 'react-icons/fa';
import './App.css';

// 1. IMPORT ALL YOUR PAGE AND CONTENT COMPONENTS
import Research from './research';
import CulturalWings from './cultural';
import TeamManager from './components/team';
import ProjectManager from './components/projects';
import ArtistManager from './components/team1';
import CollectionManager from './components/projects1';

// The Home component remains the same...
function Home() {
  // ...your existing Home JSX
  return (
    <>
      <h1>Welcome to Anantapravahah</h1>
      <div className="animation-placeholder"></div>
      <div className="organization-details">
        <h2>About Us</h2>
        <p>Foundation dedicated to Scholarly Inquiry...</p>
      </div>
      <div className="links-section">
        <Link to="/research">
          <FaBook size={50} />
          <span>Research</span>
        </Link>
        <Link to="/cultural-wings">
          <FaPalette size={50} />
          <span>Cultural Wings</span>
        </Link>
      </div>
      <div className="quote-section">
        <blockquote>"Naan kodo quote hakbidi"</blockquote>
        <p className="founder-name">- Preeth Anna</p>
      </div>
      <div className="contact-section">
        <h2>Contact Us</h2>
        <p>Email: preeth@anantapravahah.org</p>
        <p>Phone: +91 98765 43210</p>
        <p>Address: [Your Address Here]</p>
      </div>
    </>
  );
}

function App() {
  return (
    <div className="App">
      {/* 2. SET UP ALL THE ROUTES */}
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/research" element={<Research />} />
        <Route path="/cultural-wings" element={<CulturalWings />} />

        {/* Research Sub-Pages */}
        <Route path="/research/team" element={<TeamManager />} />
        <Route path="/research/projects" element={<ProjectManager />} />

        {/* Cultural Sub-Pages -- ADD THESE LINES */}
        {/* In App.js */}
        <Route path="/cultural/team1" element={<ArtistManager />} />
        <Route path="/cultural/projects1" element={<CollectionManager />} />
      </Routes>
    </div>
  );
}

export default App;