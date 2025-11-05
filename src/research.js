import { Link } from 'react-router-dom';
import PageNavigator from './components/pagenavigator'; // ## 1. IMPORT THE NEW NAVIGATOR ##

// ## 2. UPDATE THE TABS ARRAY ##
// Notice we removed the 'content' property. It's no longer needed here.
const researchTabs = [
  {
    label: 'Our Team',
    path: '/research/team',
  },
  {
    label: 'Our Projects',
    path: '/research/projects',
  },
];

export default function Research() {
  return (
    <div className="container">
      <header className="page-header">
        <h1>Anantapravahah Research Wing</h1>
        <p className="intro-text">
          Our foundation for Scholarly Inquiry, dedicated to the continuous discovery and preservation of heritage.
        </p>
      </header>

      {/* ## 3. USE THE NEW NAVIGATOR ## */}
      <PageNavigator tabs={researchTabs} />

      <footer style={{ marginTop: '40px', textAlign: 'center' }}>
        <Link to="/" className="back-link">
          &larr; Back to Home
        </Link>
      </footer>
    </div>
  );
}