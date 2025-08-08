import TrendingPage from './pages/Trending/TrendingPage';
import SettingsPage from './pages/Settings/SettingsPage';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <Router>
      <div className="app">
        <div className="main-content">
          <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
            <h1 className="page-title">Trending Repos</h1>
          </nav>
          <Routes>
            <Route path="/" element={<TrendingPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
        <MainLayout />
      </div>
    </Router>
  );
}

export default App;
