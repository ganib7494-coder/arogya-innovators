import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { chatAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useProtectedRoute } from '../hooks';
import useConnectionStatus from '../hooks/useConnectionStatus';

const quickSymptoms = [
  { telugu: 'నాకు జ్వరం మరియు తలనొప్పి ఉంది', english: 'I have fever and headache', icon: '🌡️' },
  { telugu: 'నాకు దగ్గు మరియు జ్వరం ఉంది', english: 'I have cough and fever', icon: '😷' },
  { telugu: 'నాకు తలనొప్పి ఉంది', english: 'I have headache', icon: '🤕' },
  { telugu: 'నాకు కడుపు నొప్పి ఉంది', english: 'I have stomach pain', icon: '🤢' },
  { telugu: 'నాకు వాంతులు అవుతున్నాయి', english: 'I am vomiting', icon: '🤮' },
  { telugu: 'నాకు విరేచనాలు అవుతున్నాయి', english: 'I have diarrhea', icon: '💩' },
  { telugu: 'నాకు శ్వాస తీసుకోవడంలో ఇబ్బంది ఉంది', english: 'I have difficulty breathing', icon: '😮‍💨' }
];

const demoScenarios = [
  { telugu: 'నాకు జ్వరం మరియు తలనొప్పి ఉంది', english: 'I have fever and headache', label: 'demoFeverHeadache' },
  { telugu: 'నాకు దగ్గు మరియు జ్వరం ఉంది', english: 'I have cough and fever', label: 'demoCoughFever' },
  { telugu: 'నాకు తీవ్రమైన ఛాతీ నొప్పి మరియు శ్వాస తీసుకోవడంలో ఇబ్బంది ఉంది', english: 'I have severe chest pain and difficulty breathing', label: 'demoEmergency' },
  { telugu: 'నాకు జలుబు ఉంది', english: 'I have a cold', label: 'demoMild' }
];

const Chat = () => {
  const protectedRoute = useProtectedRoute();
  const { member } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const isOnline = useConnectionStatus();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [lastAssessment, setLastAssessment] = useState(null);
  const [creatingSession, setCreatingSession] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const createSession = async () => {
      try {
        const response = await chatAPI.createSession();
        setSessionId(response.data.sessionId);
      } catch (error) {
        console.error('Failed to create session:', error);
      }
    };
    createSession();
  }, []);

  const startNewSession = async () => {
    if (creatingSession) return;

    setCreatingSession(true);
    try {
      const response = await chatAPI.createSession();
      setSessionId(response.data.sessionId);
      setMessages([]);
      setLastAssessment(null);
      setIsDemoMode(false);
    } catch (error) {
      console.error('Failed to create new session:', error);
    } finally {
      setCreatingSession(false);
    }
  };

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;

    const userMessage = {
      sender: 'user',
      text: text,
      language: language,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await chatAPI.sendMessage({
        message: text,
        language: language,
        sessionId: sessionId
      });

      const data = response.data;

      if (data.sessionId) {
        setSessionId(data.sessionId);
      }

      const assistantMessage = {
        sender: 'assistant',
        text: data.reply,
        language: data.language,
        triageLevel: data.triageLevel,
        redFlags: data.redFlags,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Track assessment data for navigation
      if (data.triageLevel) {
        setLastAssessment({
          triageLevel: data.triageLevel,
          redFlags: data.redFlags || [],
          summary: data.summary || text,
          guidance: data.guidance || data.reply,
          recommendation: data.recommendation
        });
      }

      // Show demo mode indicator
      if (data.isDemo) {
        setIsDemoMode(true);
      }
    } catch (error) {
      const errorMessage = {
        sender: 'assistant',
        text: language === 'Telugu'
          ? 'సమాధానం పొందలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.'
          : 'Failed to get response. Please try again.',
        language: language,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSymptom = (symptom) => {
    const text = language === 'Telugu' ? symptom.telugu : symptom.english;
    sendMessage(text);
  };

  const handleDemoScenario = (scenario) => {
    const text = language === 'Telugu' ? scenario.telugu : scenario.english;
    sendMessage(text);
  };

  const handleViewAssessment = () => {
    if (lastAssessment) {
      navigate('/assessment', { state: { assessment: lastAssessment } });
    }
  };

  if (!protectedRoute) return null;

  return (
    <div className="container" style={{ maxWidth: '800px', marginTop: '20px' }}>
      {/* Connection status banner */}
      {!isOnline && (
        <div className="offline-banner">
          📡 {t('internetUnavailable')}
        </div>
      )}

      {/* Demo mode banner */}
      {isDemoMode && (
        <div className="demo-banner">
          🧪 {t('demoActive')}
        </div>
      )}

      <div className="chat-container">
        <div className="chat-topbar">
          <div>
            <div className="chat-kicker">AAROGYA CONNECT · {language === 'Telugu' ? 'సురక్షిత చాట్' : 'PRIVATE SESSION'}</div>
            <h3>🩺 {t('healthAssistant')}</h3>
            <p>{t('describeSymptoms')}</p>
          </div>
          <button className="new-session-btn" onClick={startNewSession} disabled={creatingSession || loading}>
            {creatingSession ? '...' : '＋'} {language === 'Telugu' ? 'కొత్త సెషన్' : 'New session'}
          </button>
        </div>

        <div className="chat-messages">
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <p style={{ fontSize: '18px', marginBottom: '8px' }}>
                {t('greeting')}
              </p>
              <p>{t('howCanIHelp')}</p>
              <p style={{ marginTop: '16px', fontSize: '14px' }}>
                {t('pleaseDescribe')}
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index}>
              {message.triageLevel === 'EMERGENCY' && (
                <div className="emergency-banner">
                  🚨 {t('emergencyMessage')}
                </div>
              )}
              <div className={`message ${message.sender}`}>
                <div style={{ whiteSpace: 'pre-wrap' }}>{message.text}</div>
                <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.7 }}>
                  {message.timestamp?.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <div style={{ width: '8px', height: '8px', background: '#6b7280', borderRadius: '50%', animation: 'pulse 1s infinite' }}></div>
                <div style={{ width: '8px', height: '8px', background: '#6b7280', borderRadius: '50%', animation: 'pulse 1s infinite 0.2s' }}></div>
                <div style={{ width: '8px', height: '8px', background: '#6b7280', borderRadius: '50%', animation: 'pulse 1s infinite 0.4s' }}></div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Assessment button */}
        {lastAssessment && (
          <div style={{ padding: '12px 16px', borderTop: '1px solid #e5e7eb', background: '#f0fdf4' }}>
            <button
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleViewAssessment}
            >
              📋 {t('assessment')}
            </button>
          </div>
        )}

        {/* Demo scenarios */}
        <div className="demo-scenarios">
          <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#6b7280', marginBottom: '8px' }}>
            🧪 {t('tryDemoScenarios')}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {demoScenarios.map((scenario, index) => (
              <button
                key={index}
                className="quick-btn"
                onClick={() => handleDemoScenario(scenario)}
                disabled={loading}
              >
                {language === 'Telugu' ? scenario.telugu : scenario.english}
              </button>
            ))}
          </div>
        </div>

        <div className="quick-buttons">
          {quickSymptoms.map((symptom, index) => (
            <button
              key={index}
              className="quick-btn"
              onClick={() => handleQuickSymptom(symptom)}
              disabled={loading}
            >
              {symptom.icon} {language === 'Telugu' ? symptom.telugu : symptom.english}
            </button>
          ))}
        </div>

        <div className="chat-input-container">
          <input
            type="text"
            className="chat-input"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(inputMessage)}
            placeholder={language === 'Telugu' ? t('typeSymptoms') : t('typeSymptoms')}
            disabled={loading}
          />
          <button
            className="btn btn-primary"
            onClick={() => sendMessage(inputMessage)}
            disabled={loading || !inputMessage.trim()}
          >
            {t('send')}
          </button>
        </div>
      </div>

      <div className="disclaimer">
        <strong>{t('disclaimer')}:</strong>{' '}
        {language === 'Telugu'
          ? 'ఇది వైద్య నిర్ధారణ కాదు. అవసరమైతే వైద్యునిని సంప్రదించండి.'
          : 'This is NOT a medical diagnosis. Please consult a doctor for proper medical advice.'}
      </div>
    </div>
  );
};

export default Chat;