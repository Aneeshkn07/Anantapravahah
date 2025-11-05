// src/cultural.js
import PageNavigator from './components/pagenavigator'; // ## 1. IMPORT NAVIGATOR ##
import { Link } from 'react-router-dom'; // Import Link for the back button

// ## 2. DEFINE THE UPDATED TABS WITH PATHS ##
// In cultural.js
const culturalTabs = [
  {
    label: 'Our Team',
    path: '/cultural/team1', // New label and path
  },
  {
    label: 'Our Projects',
    path: '/cultural/projects1', // New label and path
  },
];

// ## 3. REBUILD THE COMPONENT AS A LANDING PAGE ##
export default function CulturalWings() {
  return (
    <div className="container">
      <header className="page-header">
        <h1>Anantapravahah Cultural Wing</h1>
        <p className="intro-text">
          Curation of Heritage, Antiquity, Artistry, and the Natural World.
        </p>
      </header>

      {/* Use the PageNavigator instead of the old layout */}
      <PageNavigator tabs={culturalTabs} />

      <footer style={{ marginTop: '40px', textAlign: 'center' }}>
        <Link to="/" className="back-link">
          &larr; Back to Home
        </Link>
      </footer>
    </div>
  );
}