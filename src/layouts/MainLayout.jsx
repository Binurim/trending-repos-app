import { Link, useLocation } from 'react-router-dom';
import { FaStar, FaCog } from 'react-icons/fa';
import '../App.css';

const MainLayout = () => {
  const location = useLocation();
  return (
    <div className="tab-bar">
      <Link
        to="/"
        style={{ textDecoration: 'none' }}
        className={`tab-item ${location.pathname === '/' ? 'active' : ''}`}
      >
        <FaStar />
        <span>Trending</span>
      </Link>
      <Link
        to="/settings"
        style={{ textDecoration: 'none' }}
        className={`tab-item ${
          location.pathname === '/settings' ? 'active' : ''
        }`}
      >
        <FaCog />
        <span>Settings</span>
      </Link>
    </div>
  );
};

export default MainLayout;
