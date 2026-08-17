import { useState, useEffect } from 'react';
import { Member, ChatSession, SymptomAssessment, Referral } from 'mongoose';
import { useProtectedRoute } from '../hooks';

const Admin = () => {
  const protectedRoute = useProtectedRoute();
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalAssessments: 0,
    emergencyCases: 0,
    totalReferrals: 0
  });
  const [recentAssessments, setRecentAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/admin/stats');
        const data = await response.json();
        
        if (data.success) {
          setStats(data.stats);
          setRecentAssessments(data.recentAssessments || []);
        }
      } catch (error) {
        console.error('Failed to fetch admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  if (!protectedRoute) return null;

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container" style={{ maxWidth: '1200px', marginTop: '20px' }}>
      <h2 style={{ marginBottom: '24px', color: '#1f2937' }}>Admin Dashboard</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>👥</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#2563eb' }}>{stats.totalMembers}</div>
          <div style={{ color: '#6b7280' }}>Total Registered Users</div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🩺</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#10b981' }}>{stats.totalAssessments}</div>
          <div style={{ color: '#6b7280' }}>Total Assessments</div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🚨</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#dc2626' }}>{stats.emergencyCases}</div>
          <div style={{ color: '#6b7280' }}>Emergency Cases</div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏥</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#f59e0b' }}>{stats.totalReferrals}</div>
          <div style={{ color: '#6b7280' }}>PHC Referrals</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Recent Assessments</h3>
        {recentAssessments.length === 0 ? (
          <p style={{ color: '#6b7280' }}>No assessments yet</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Symptoms</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Level</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Language</th>
                </tr>
              </thead>
              <tbody>
                {recentAssessments.map((assessment) => (
                  <tr key={assessment._id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '12px' }}>
                      {new Date(assessment.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '12px' }}>
                      {assessment.symptoms?.slice(0, 3).join(', ')}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: assessment.triageLevel === 'EMERGENCY' ? '#dc2626' : '#10b981'
                      }}>
                        {assessment.triageLevel}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>{assessment.language}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
