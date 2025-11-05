// src/components/PageLayout.js
import { Link } from 'react-router-dom';
import Tabs from './tab'; // Make sure your Tabs component is at src/components/tab.js

export default function PageLayout({ title, introText, tabsData }) {
  return (
    <div className="container">
      <header className="page-header">
        <h1>{title}</h1>
        <p className="intro-text">{introText}</p>
      </header>

      <Tabs tabs={tabsData} />

      <footer style={{ marginTop: '40px', textAlign: 'center' }}>
        <Link to="/" className="back-link">
          &larr; Back to Home
        </Link>
      </footer>
    </div>
  );
}