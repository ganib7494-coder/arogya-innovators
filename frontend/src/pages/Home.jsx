import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { t, language, setLanguage } = useLanguage();
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-logo">🏥</div>
          <h1>{t('appName')}</h1>
          <p className="hero-subtitle">{t('heroSubtitle')}</p>
          <p className="hero-description">{t('heroDescription')}</p>

          {/* Language Selector */}
          <div className="language-selector">
            <span className="language-label">{t('selectLanguage')}:</span>
            <div className="language-buttons">
              <button
                className={`language-btn ${language === 'Telugu' ? 'active' : ''}`}
                onClick={() => setLanguage('Telugu')}
              >
                తెలుగు
              </button>
              <button
                className={`language-btn ${language === 'English' ? 'active' : ''}`}
                onClick={() => setLanguage('English')}
              >
                English
              </button>
            </div>
          </div>

          <div className="hero-buttons">
            <Link to={isAuthenticated ? '/chat' : '/register'} className="btn btn-primary btn-large">
              🩺 {t('checkSymptoms')}
            </Link>
          </div>

          <div className="hero-secondary-links">
            <Link to="/facilities" className="hero-link">🏥 {t('healthcareFacilities')}</Link>
            <Link to="/privacy" className="hero-link">🔒 {t('privacy')}</Link>
            <Link to="/about" className="hero-link">ℹ️ {t('about')}</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">🩺</div>
          <h3>{language === 'Telugu' ? 'లక్షణాలను చెప్పండి' : 'Describe Symptoms'}</h3>
          <p>{language === 'Telugu'
            ? 'తెలుగు లేదా ఇంగ్లీషులో మీ లక్షణాలను వివరించండి మరియు తక్షణ మార్గదర్శకత్వం పొందండి'
            : 'Describe your symptoms in Telugu or English and get instant guidance'}</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏥</div>
          <h3>{language === 'Telugu' ? 'ఆరోగ్య మార్గదర్శకం' : 'Health Guidance'}</h3>
          <p>{language === 'Telugu'
            ? 'సురక్షితమైన ఆరోగ్య మార్గదర్శకత్వం మరియు సమీప PHC సిఫార్సులు పొందండి'
            : 'Get safe health guidance and recommendations for nearby PHC'}</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🚑</div>
          <h3>{language === 'Telugu' ? 'ఆరోగ్య కేంద్రాలు' : 'Healthcare Facilities'}</h3>
          <p>{language === 'Telugu'
            ? 'పశ్చిమ గోదావరి జిల్లాలో ఆరోగ్య కేంద్రాలను కనుగొనండి'
            : 'Find healthcare facilities in West Godavari district'}</p>
        </div>
      </section>

      <div className="disclaimer">
        <strong>{t('disclaimer')}:</strong> {t('safetyNotice')}
      </div>
    </div>
  );
};

export default Home;