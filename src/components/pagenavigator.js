import { Link } from 'react-router-dom';
import './pagenavigator.css'; // We can add some basic styling

export default function PageNavigator({ tabs }) {
  return (
    <nav className="page-navigation">
      {tabs.map(tab => (
        <Link key={tab.label} to={tab.path} className="nav-link">
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}