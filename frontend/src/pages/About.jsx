import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t, language } = useLanguage();

  return (
    <div className="container" style={{ maxWidth: '800px', marginTop: '20px' }}>
      <div className="card">
        <h2 style={{ marginBottom: '24px', color: '#1f2937' }}>{t('aboutTitle')}</h2>

        <p style={{ color: '#4b5563', marginBottom: '24px', lineHeight: '1.8' }}>
          {t('aboutDescription')}
        </p>

        <div style={{
          padding: '16px',
          background: '#f0f9ff',
          border: '1px solid #38bdf8',
          borderRadius: '8px',
          marginBottom: '16px'
        }}>
          <strong style={{ color: '#075985' }}>👥 {t('teamName')}</strong>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ color: '#1f2937', marginBottom: '8px' }}>🎯 {language === 'Telugu' ? 'సమస్య' : 'Problem'}</h3>
          <p style={{ color: '#4b5563', lineHeight: '1.8' }}>{t('problemStatement')}</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ color: '#1f2937', marginBottom: '8px' }}>💡 {language === 'Telugu' ? 'మా పరిష్కారం' : 'Our Solution'}</h3>
          <p style={{ color: '#4b5563', lineHeight: '1.8' }}>{t('ourSolution')}</p>
        </div>

        <div style={{
          padding: '16px',
          background: '#fef3c7',
          border: '1px solid #f59e0b',
          borderRadius: '8px'
        }}>
          <strong style={{ color: '#92400e' }}>⚠️ {t('disclaimer')}:</strong>
          <p style={{ color: '#92400e', marginTop: '8px' }}>
            {t('preliminaryGuidance')}
          </p>
          <p style={{ color: '#92400e', marginTop: '8px' }}>
            {t('emergencyProfessionalCare')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;