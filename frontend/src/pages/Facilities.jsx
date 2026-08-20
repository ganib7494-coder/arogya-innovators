import { useState, useEffect } from 'react';
import { facilityAPI } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

const Facilities = () => {
  const { t, language } = useLanguage();
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        const response = await facilityAPI.getAll();
        setFacilities(response.data.data || []);
      } catch (err) {
        setError(language === 'Telugu'
          ? 'ఆరోగ్య కేంద్రాలను లోడ్ చేయడంలో విఫలమైంది.'
          : 'Failed to load healthcare facilities.');
      } finally {
        setLoading(false);
      }
    };
    fetchFacilities();
  }, [language]);

  const getTypeLabel = (type) => {
    switch (type) {
      case 'SUB_CENTER': return t('subCentre');
      case 'PHC': return t('phc');
      case 'CHC': return t('chc');
      case 'DISTRICT_HOSPITAL': return t('districtHospital');
      default: return t('otherFacility');
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'SUB_CENTER': return '🏥';
      case 'PHC': return '🏥';
      case 'CHC': return '🏥';
      case 'DISTRICT_HOSPITAL': return '🏨';
      default: return '🏥';
    }
  };

  const filteredFacilities = facilities.filter(f => {
    if (filter !== 'ALL' && f.facilityType !== filter) return false;
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      return f.name.toLowerCase().includes(search) ||
        f.district.toLowerCase().includes(search) ||
        f.mandal.toLowerCase().includes(search) ||
        f.village.toLowerCase().includes(search) ||
        (f.cities || []).some(city => city.toLowerCase().includes(search));
    }
    return true;
  });

  if (loading) {
    return <div className="loading">{t('loading')}</div>;
  }

  return (
    <div className="container" style={{ maxWidth: '1000px', marginTop: '20px' }}>
      <h2 style={{ marginBottom: '8px', color: '#1f2937' }}>{t('findFacilities')}</h2>
      <p style={{ color: '#6b7280', marginBottom: '24px', fontSize: '14px' }}>
        {t('sampleDataNote')}
      </p>

        <div className="emergency-contacts" style={{ marginBottom: '24px' }}>
          <strong>{language === 'Telugu' ? 'అత్యవసర సహాయం' : 'Emergency help'}</strong>
          <a href="tel:108"><span>108</span> {language === 'Telugu' ? 'అంబులెన్స్' : 'AP ambulance'}</a>
          <a href="tel:112"><span>112</span> {language === 'Telugu' ? 'అత్యవసర సేవలు' : 'Unified emergency'}</a>
          <a href="tel:104"><span>104</span> {language === 'Telugu' ? 'ఆరోగ్య సలహా' : 'Health advice'}</a>
        </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <input
          type="text"
          className="input"
          style={{ flex: 1, minWidth: '200px', marginBottom: 0 }}
          placeholder={language === 'Telugu' ? 'జిల్లా, నగరం లేదా మండలం ద్వారా వెతకండి...' : 'Search district, city or mandal...'}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="input"
          style={{ width: 'auto', marginBottom: 0 }}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="ALL">{t('allTypes')}</option>
          <option value="SUB_CENTER">{t('subCentre')}</option>
          <option value="PHC">{t('phc')}</option>
          <option value="CHC">{t('chc')}</option>
          <option value="DISTRICT_HOSPITAL">{t('districtHospital')}</option>
        </select>
      </div>

      {error && (
        <div className="error" style={{ marginBottom: '16px', padding: '12px', background: '#fee2e2', borderRadius: '8px' }}>
          {error}
        </div>
      )}

      {filteredFacilities.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: '#6b7280', fontSize: '18px' }}>{t('noFacilitiesFound')}</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {filteredFacilities.map((facility, index) => (
            <div key={index} className="card" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '24px' }}>{getTypeIcon(facility.facilityType)}</span>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '16px', color: '#1f2937' }}>{facility.name}</h3>
                    <span style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      background: '#e0f2fe',
                      color: '#0369a1',
                      marginTop: '4px'
                    }}>
                      {getTypeLabel(facility.facilityType)}
                    </span>
                  </div>
                </div>
                {facility.isSampleData && (
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    background: '#fef3c7',
                    color: '#92400e'
                  }}>
                    {t('sampleData')}
                  </span>
                )}
              </div>

              <div style={{ fontSize: '14px', color: '#4b5563', marginBottom: '8px' }}>
                <div style={{ marginBottom: '4px' }}>
                  <strong>{t('address')}:</strong> {facility.address || `${facility.village}, ${facility.mandal}`}
                </div>
                {facility.phone && (
                  <div style={{ marginBottom: '4px' }}>
                    <strong>{t('phone')}:</strong> {facility.phone}
                  </div>
                )}
                {facility.workingHours && (
                  <div style={{ marginBottom: '4px' }}>
                    <strong>{t('hours')}:</strong> {facility.workingHours}
                  </div>
                )}
                {facility.cities && facility.cities.length > 0 && (
                  <div style={{ marginBottom: '4px' }}>
                    <strong>{language === 'Telugu' ? 'ప్రధాన నగరాలు:' : 'Key cities:'}</strong> {facility.cities.join(', ')}
                  </div>
                )}
              </div>

              {facility.services && facility.services.length > 0 && (
                <div style={{ marginBottom: '8px' }}>
                  <strong style={{ fontSize: '13px' }}>{t('services')}:</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                    {facility.services.map((service, i) => (
                      <span key={i} style={{
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        background: '#f3f4f6',
                        color: '#374151'
                      }}>
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {facility.emergencyAvailable && (
                <div style={{
                  padding: '8px',
                  borderRadius: '8px',
                  background: '#fee2e2',
                  color: '#991b1b',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  textAlign: 'center'
                }}>
                  🚨 {t('emergencyAvailable')}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Facilities;