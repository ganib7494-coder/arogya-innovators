import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { chatAPI, symptomAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useProtectedRoute } from '../hooks';

const Dashboard = () => {
  const protectedRoute = useProtectedRoute();
  const { member } = useAuth();
  const [recentChats, setRecentChats] = useState([]);
  const [recentAssessments, setRecentAssessments] = useState([]);
  const [stats, setStats] = useState({ chats: 0, assessments: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sessionsRes, historyRes] = await Promise.all([
          chatAPI.getSessions(),
          symptomAPI.getHistory(1, 5)
        ]);

        setRecentChats(sessionsRes.data.sessions || []);
        setRecentAssessments(historyRes.data.assessments || []);
        setStats({
          chats: sessionsRes.data.count || 0,
          assessments: historyRes.data.total || 0
        });
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      }
    };

    fetchData();
  }, []);

  if (!protectedRoute) return null;

  const lang = member?.language || 'Telugu';

  return (
    <div className="container" style={{ maxWidth: '1000px', marginTop: '20px' }}>
      <h2 style={{ marginBottom: '8px', color: '#1f2937' }}>
        {lang === 'Telugu' ? `నమస్కారం, ${member?.name}!` : `Hello, ${member?.name}!`}
      </h2>
      <p style={{ color: '#6b7280', marginBottom: '32px' }}>
        {lang === 'Telugu' ? 'మీ ఆరోగ్య సహాయకుడుకి స్వాగతం' : 'Welcome to your Health Assistant Dashboard'}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>💬</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>{stats.chats}</div>
          <div style={{ color: '#6b7280', fontSize: '14px' }}>
            {lang === 'Telugu' ? 'చాట్ సెషన్లు' : 'Chat Sessions'}
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🩺</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>{stats.assessments}</div>
          <div style={{ color: '#6b7280', fontSize: '14px' }}>
            {lang === 'Telugu' ? 'లక్షణ అంచనాలు' : 'Symptom Assessments'}
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📋</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>0</div>
          <div style={{ color: '#6b7280', fontSize: '14px' }}>
            {lang === 'Telugu' ? 'రెఫరల్స్' : 'Referrals'}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>
            {lang === 'Telugu' ? 'తక్షణ చాట్ ప్రారంభించండి' : 'Start Quick Chat'}
          </h3>
          <p style={{ color: '#6b7280', marginBottom: '16px', fontSize: '14px' }}>
            {lang === 'Telugu'
              ? 'మీ లక్షణాలను వివరించడానికి వెంటనే చాట్ ప్రారంభించండి'
              : 'Start a chat immediately to describe your symptoms'}
          </p>
          <Link to="/chat" className="btn btn-primary" style={{ width: '100%' }}>
            {lang === 'Telugu' ? 'లక్షణాలు చెప్పండి' : 'Describe Symptoms'}
          </Link>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>
            {lang === 'Telugu' ? 'మునుపటి చాట్లు' : 'Recent Chats'}
          </h3>
          {recentChats.length === 0 ? (
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              {lang === 'Telugu' ? 'ఇంకా చాట్లు లేవు' : 'No chats yet'}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recentChats.slice(0, 3).map((chat) => (
                <Link
                  key={chat.id}
                  to={`/chat?session=${chat.id}`}
                  style={{
                    padding: '12px',
                    background: '#f9fafb',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: '#1f2937',
                    display: 'block'
                  }}
                >
                  <div style={{ fontWeight: '500', marginBottom: '4px' }}>
                    {chat.title || (lang === 'Telugu' ? 'చాట్' : 'Chat')}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    {new Date(chat.createdAt).toLocaleDateString()}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>
            {lang === 'Telugu' ? 'మునుపటి అంచనాలు' : 'Recent Assessments'}
          </h3>
          {recentAssessments.length === 0 ? (
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              {lang === 'Telugu' ? 'ఇంకా అంచనాలు లేవు' : 'No assessments yet'}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recentAssessments.slice(0, 3).map((assessment) => (
                <Link
                  key={assessment.id}
                  to="/history"
                  style={{
                    padding: '12px',
                    background: '#f9fafb',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: '#1f2937',
                    display: 'block'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: '500', fontSize: '14px' }}>
                      {assessment.symptoms?.slice(0, 2).join(', ')}
                    </span>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      color: 'white',
                      backgroundColor: assessment.triageLevel === 'EMERGENCY' ? '#dc2626' : '#10b981'
                    }}>
                      {assessment.triageLevel}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    {new Date(assessment.createdAt).toLocaleDateString()}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="disclaimer" style={{ marginTop: '32px' }}>
        <strong>{lang === 'Telugu' ? 'గమనిక:' : 'Disclaimer:'}</strong>{' '}
        {lang === 'Telugu'
          ? 'ఈ సేవ వైద్య నిర్ధారణ లేదా వైద్యుని ప్రత్యామ్నాయం కాదు. అత్యవసర పరిస్థితిలో వెంటనే వైద్య సహాయం పొందండి.'
          : 'This service does not provide medical diagnosis or replace a doctor. Seek immediate medical attention in emergencies.'}
      </div>
    </div>
  );
};

export default Dashboard;
