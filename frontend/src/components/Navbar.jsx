import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const { member, logout, isAuthenticated } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          🏥 {t('appName')}
        </Link>
        <div className="nav-links">
          {/* Language toggle */}
          <div className="nav-language-toggle">
            <button
              className={`nav-lang-btn ${language === 'Telugu' ? 'active' : ''}`}
              onClick={() => setLanguage('Telugu')}
            >
              తె
            </button>
            <button
              className={`nav-lang-btn ${language === 'English' ? 'active' : ''}`}
              onClick={() => setLanguage('English')}
            >
              En
            </button>
          </div>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link">{t('dashboard')}</Link>
              <Link to="/chat" className="nav-link">{t('chat')}</Link>
              <Link to="/facilities" className="nav-link">🏥 {t('healthcareFacilities')}</Link>
              <Link to="/history" className="nav-link">{t('history')}</Link>
              <Link to="/profile" className="nav-link">{t('profile')}</Link>
              <span style={{ color: '#6b7280' }}>{member?.name}</span>
              <button onClick={handleLogout} className="btn btn-danger" style={{ padding: '8px 16px', fontSize: '14px' }}>
                {t('logout')}
              </button>
            </>
          ) : (
            <>
              <Link to="/facilities" className="nav-link">🏥 {t('healthcareFacilities')}</Link>
              <Link to="/login" className="nav-link">{t('login')}</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                {t('register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;