import { useLanguage } from '../context/LanguageContext';

const Privacy = () => {
  const { t, language } = useLanguage();

  return (
    <div className="container" style={{ maxWidth: '800px', marginTop: '20px' }}>
      <div className="card">
        <h2 style={{ marginBottom: '24px', color: '#1f2937' }}>{t('privacyTitle')}</h2>

        <p style={{ color: '#4b5563', marginBottom: '24px' }}>
          {t('privacyIntro')}
        </p>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ color: '#1f2937', marginBottom: '12px' }}>{t('whatWeCollect')}</h3>
          <ul style={{ paddingLeft: '20px', color: '#4b5563', lineHeight: '1.8' }}>
            {language === 'Telugu' ? (
              <>
                <li>మీరు నమోదు చేసిన పేరు, ఇమెయిల్, ఫోన్ నంబర్, వయస్సు, లింగం</li>
                <li>మీరు చెప్పిన లక్షణాల సమాచారం</li>
                <li>చాట్ సెషన్ చరిత్ర</li>
                <li>లక్షణ అంచనా ఫలితాలు</li>
              </>
            ) : (
              <>
                <li>Name, email, phone number, age, and gender you provide during registration</li>
                <li>Symptom information you share during chat</li>
                <li>Chat session history</li>
                <li>Symptom assessment results</li>
              </>
            )}
          </ul>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ color: '#1f2937', marginBottom: '12px' }}>{t('whyWeCollect')}</h3>
          <ul style={{ paddingLeft: '20px', color: '#4b5563', lineHeight: '1.8' }}>
            {language === 'Telugu' ? (
              <>
                <li>మీ లక్షణాలను బాగా అర్థం చేసుకోవడానికి</li>
                <li>మీ వయస్సు మరియు లింగం ఆధారంగా మరింత ఖచ్చితమైన మార్గదర్శకత్వం అందించడానికి</li>
                <li>మీ చాట్ చరిత్రను భద్రపరచడానికి</li>
                <li>మీ ఆరోగ్య స్థితిని ట్రాక్ చేయడానికి</li>
              </>
            ) : (
              <>
                <li>To better understand your symptoms</li>
                <li>To provide more accurate guidance based on your age and gender</li>
                <li>To save your chat history for future reference</li>
                <li>To track your health status over time</li>
              </>
            )}
          </ul>
        </div>

        <div style={{
          padding: '16px',
          background: '#fef3c7',
          border: '1px solid #f59e0b',
          borderRadius: '8px',
          marginBottom: '16px'
        }}>
          <strong style={{ color: '#92400e' }}>⚠️ {t('disclaimer')}:</strong>
          <p style={{ color: '#92400e', marginTop: '8px' }}>
            {t('preliminaryGuidance')}
          </p>
          <p style={{ color: '#92400e', marginTop: '8px' }}>
            {t('emergencyProfessionalCare')}
          </p>
        </div>

        <div style={{
          padding: '16px',
          background: '#f0fdf4',
          border: '1px solid #22c55e',
          borderRadius: '8px'
        }}>
          <strong style={{ color: '#166534' }}>🔒 {language === 'Telugu' ? 'మీ డేటా భద్రత:' : 'Your Data Security:'}</strong>
          <p style={{ color: '#166534', marginTop: '8px' }}>
            {language === 'Telugu'
              ? 'మీ సమాచారం సురక్షితంగా నిల్వ చేయబడుతుంది. మీ అనుమతి లేకుండా మూడవ పక్షాలతో పంచుకోబడదు. మీరు ఎప్పుడైనా మీ అకౌంట్ మరియు డేటాను తొలగించవచ్చు.'
              : 'Your information is stored securely and never shared with third parties without your consent. You can delete your account and data at any time.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;