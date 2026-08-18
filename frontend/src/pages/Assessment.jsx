import { useLocation, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Assessment = () => {
  const { t, language } = useLanguage();
  const location = useLocation();
  const assessment = location.state?.assessment;

  if (!assessment) {
    return (
      <div className="container" style={{ maxWidth: '600px', marginTop: '40px', textAlign: 'center' }}>
        <div className="card">
          <p style={{ color: '#6b7280', fontSize: '18px', marginBottom: '16px' }}>
            {language === 'Telugu'
              ? 'అంచనా డేటా అందుబాటులో లేదు. దయచేసి ముందుగా లక్షణాలను తనిఖీ చేయండి.'
              : 'No assessment data available. Please check your symptoms first.'}
          </p>
          <Link to="/chat" className="btn btn-primary">
            {t('checkSymptoms')}
          </Link>
        </div>
      </div>
    );
  }

  const getUrgencyColor = (level) => {
    switch (level) {
      case 'EMERGENCY': return '#dc2626';
      case 'URGENT': return '#f59e0b';
      case 'MODERATE': return '#3b82f6';
      case 'LOW': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getUrgencyLabel = (level) => {
    switch (level) {
      case 'EMERGENCY': return t('emergency');
      case 'URGENT': return t('urgent');
      case 'MODERATE': return t('moderate');
      case 'LOW': return t('low');
      default: return level;
    }
  };

  const getRecommendation = (level) => {
    switch (level) {
      case 'EMERGENCY': return t('seekEmergency');
      case 'URGENT': return t('seekPromptly');
      case 'MODERATE': return t('consultSoon');
      default: return t('monitorSymptoms');
    }
  };

  const isEmergency = assessment.triageLevel === 'EMERGENCY';

  return (
    <div className="container" style={{ maxWidth: '700px', marginTop: '20px' }}>
      {isEmergency && (
        <div className="emergency-banner" style={{ margin: '0 0 20px' }}>
          🚨 {t('emergencyMessage')}
        </div>
      )}

      <div className="card">
        <h2 style={{ marginBottom: '24px', color: '#1f2937' }}>{t('assessment')}</h2>

        {/* Urgency Level */}
        <div style={{ marginBottom: '24px' }}>
          <strong style={{ color: '#374151', display: 'block', marginBottom: '8px' }}>
            {t('urgencyLevel')}
          </strong>
          <span style={{
            display: 'inline-block',
            padding: '8px 20px',
            borderRadius: '24px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: 'white',
            backgroundColor: getUrgencyColor(assessment.triageLevel)
          }}>
            {getUrgencyLabel(assessment.triageLevel)}
          </span>
        </div>

        {/* Symptom Summary */}
        {assessment.summary && (
          <div style={{ marginBottom: '24px' }}>
            <strong style={{ color: '#374151', display: 'block', marginBottom: '8px' }}>
              {t('symptomSummary')}
            </strong>
            <p style={{ color: '#4b5563', fontSize: '16px' }}>{assessment.summary}</p>
          </div>
        )}

        {/* Red Flags */}
        {assessment.redFlags && assessment.redFlags.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <strong style={{ color: '#dc2626', display: 'block', marginBottom: '8px' }}>
              🚨 {t('redFlags')}
            </strong>
            <ul style={{ paddingLeft: '20px', color: '#dc2626' }}>
              {assessment.redFlags.map((flag, index) => (
                <li key={index}>{flag}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Guidance */}
        {assessment.guidance && (
          <div style={{ marginBottom: '24px' }}>
            <strong style={{ color: '#374151', display: 'block', marginBottom: '8px' }}>
              {t('guidance')}
            </strong>
            <p style={{ color: '#4b5563', fontSize: '16px', lineHeight: '1.8' }}>{assessment.guidance}</p>
          </div>
        )}

        {/* Recommended Action */}
        <div style={{
          padding: '16px',
          background: '#f0fdf4',
          border: '1px solid #22c55e',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <strong style={{ color: '#166534', display: 'block', marginBottom: '8px' }}>
            {t('recommendedAction')}
          </strong>
          <p style={{ color: '#166534', fontSize: '16px' }}>{getRecommendation(assessment.triageLevel)}</p>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/facilities" className="btn btn-primary" style={{ flex: 1, minWidth: '200px' }}>
            🏥 {t('seeFacilities')}
          </Link>
          {isEmergency && (
            <a
              href="tel:108"
              className="btn btn-danger"
              style={{ flex: 1, minWidth: '200px' }}
            >
              🚨 {t('getEmergencyHelp')}
            </a>
          )}
        </div>

        {/* Disclaimer */}
        <div className="disclaimer" style={{ margin: '24px 0 0' }}>
          <strong>{t('disclaimer')}:</strong>{' '}
          {language === 'Telugu'
            ? 'ఇది వైద్య నిర్ధారణ కాదు. అవసరమైతే వైద్యునిని సంప్రదించండి.'
            : 'This is NOT a medical diagnosis. Consult a doctor if needed.'}
        </div>
      </div>
    </div>
  );
};

export default Assessment;