import { useState, useEffect } from 'react';
import { symptomAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useProtectedRoute } from '../hooks';

const History = () => {
  const protectedRoute = useProtectedRoute();
  const { member } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await symptomAPI.getHistory();
        setAssessments(response.data.assessments);
      } catch (error) {
        console.error('Failed to fetch history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (!protectedRoute) return null;

  const getTriageColor = (level) => {
    switch (level) {
      case 'EMERGENCY': return '#dc2626';
      case 'URGENT': return '#f59e0b';
      case 'MODERATE': return '#3b82f6';
      case 'LOW': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getTriageText = (level) => {
    switch (level) {
      case 'EMERGENCY': return member?.language === 'Telugu' ? 'అత్యవసరం' : 'Emergency';
      case 'URGENT': return member?.language === 'Telugu' ? 'ఆందోళనాత్మకం' : 'Urgent';
      case 'MODERATE': return member?.language === 'Telugu' ? 'మధ్యస్థం' : 'Moderate';
      case 'LOW': return member?.language === 'Telugu' ? 'తక్కువ' : 'Low';
      default: return level;
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container" style={{ maxWidth: '800px', marginTop: '20px' }}>
      <h2 style={{ marginBottom: '24px', color: '#1f2937' }}>
        {member?.language === 'Telugu' ? 'మునుపటి అంచనాలు' : 'Previous Assessments'}
      </h2>

      {assessments.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: '#6b7280', fontSize: '18px' }}>
            {member?.language === 'Telugu'
              ? 'ఇంకా అంచనాలు లేవు. చాట్ ప్రారంభించండి.'
              : 'No assessments yet. Start a chat to get started.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {assessments.map((assessment) => (
            <div key={assessment.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <span style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: 'white',
                    backgroundColor: getTriageColor(assessment.triageLevel)
                  }}>
                    {getTriageText(assessment.triageLevel)}
                  </span>
                </div>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>
                  {new Date(assessment.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <strong>{member?.language === 'Telugu' ? 'లక్షణాలు:' : 'Symptoms:'}</strong>
                <p style={{ margin: '4px 0', color: '#4b5563' }}>
                  {assessment.symptoms?.join(', ') || 'N/A'}
                </p>
              </div>

              {assessment.redFlags && assessment.redFlags.length > 0 && (
                <div style={{ marginBottom: '12px' }}>
                  <strong style={{ color: '#dc2626' }}>
                    {member?.language === 'Telugu' ? 'అత్యవసర సూచనలు:' : 'Red Flags:'}
                  </strong>
                  <ul style={{ margin: '4px 0', paddingLeft: '20px', color: '#dc2626' }}>
                    {assessment.redFlags.map((flag, index) => (
                      <li key={index}>{flag}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={{ padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                <strong>{member?.language === 'Telugu' ? 'సిఫారసు:' : 'Recommendation:'}</strong>
                <p style={{ margin: '4px 0', color: '#4b5563', fontSize: '14px' }}>
                  {assessment.recommendation}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
