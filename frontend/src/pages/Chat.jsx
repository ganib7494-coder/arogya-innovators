import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { chatAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useProtectedRoute } from '../hooks';

const quickSymptoms = [
  { telugu: 'జ్వరం', english: 'Fever', icon: '🌡️' },
  { telugu: 'దగ్గు', english: 'Cough', icon: '😷' },
  { telugu: 'తలనొప్పి', english: 'Headache', icon: '🤕' },
  { telugu: 'కడుపు నొప్పి', english: 'Stomach Pain', icon: '🤢' },
  { telugu: 'వాంతులు', english: 'Vomiting', icon: '🤮' },
  { telugu: 'విరేచనాలు', english: 'Diarrhea', icon: '💩' },
  { telugu: 'శ్వాస తీసుకోవడంలో ఇబ్బంది', english: 'Breathing Difficulty', icon: '😮‍💨' }
];

const Chat = () => {
  const protectedRoute = useProtectedRoute();
  const { member } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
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

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;

    const userMessage = {
      sender: 'user',
      text: text,
      language: member?.language || 'Telugu',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await chatAPI.sendMessage({
        message: text,
        language: member?.language || 'Telugu',
        sessionId: sessionId
      });

      const assistantMessage = {
        sender: 'assistant',
        text: response.data.reply,
        language: response.data.language,
        triageLevel: response.data.triageLevel,
        redFlags: response.data.redFlags,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = {
        sender: 'assistant',
        text: member?.language === 'Telugu'
          ? 'సమాధానం పొందలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.'
          : 'Failed to get response. Please try again.',
        language: member?.language || 'Telugu',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSymptom = (symptom) => {
    const text = member?.language === 'Telugu' ? symptom.telugu : symptom.english;
    sendMessage(text);
  };

  if (!protectedRoute) return null;

  return (
    <div className="container" style={{ maxWidth: '800px', marginTop: '20px' }}>
      <div className="chat-container">
        <div style={{ padding: '16px', borderBottom: '1px solid #e5e7eb', background: 'white' }}>
          <h3 style={{ margin: 0, color: '#1f2937' }}>
            ఆరోగ్య సహాయకుడు / Health Assistant
          </h3>
          <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#6b7280' }}>
            మీ లక్షణాలను వివరించండి / Describe your symptoms
          </p>
        </div>

        <div className="chat-messages">
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <p style={{ fontSize: '18px', marginBottom: '8px' }}>
                నమస్కారం! నేను మీ ఆరోగ్య సహాయకుడు.
              </p>
              <p>Hello! I am your health assistant. How can I help you today?</p>
              <p style={{ marginTop: '16px', fontSize: '14px' }}>
                Please describe your symptoms or use the quick buttons below.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index}>
              {message.triageLevel === 'EMERGENCY' && (
                <div className="emergency-banner">
                  {message.language === 'Telugu'
                    ? 'ఇది అత్యవసర పరిస్థితి కావచ్చు. వెంటనే అత్యవసర వైద్య సహాయం పొందండి.'
                    : 'This may be an emergency. Please seek immediate medical attention.'}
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

        <div className="quick-buttons">
          {quickSymptoms.map((symptom, index) => (
            <button
              key={index}
              className="quick-btn"
              onClick={() => handleQuickSymptom(symptom)}
              disabled={loading}
            >
              {symptom.icon} {member?.language === 'Telugu' ? symptom.telugu : symptom.english}
            </button>
          ))}
        </div>

        <div className="chat-input-container">
          <input
            type="text"
            className="chat-input"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputMessage)}
            placeholder={member?.language === 'Telugu' ? 'మీ లక్షణాలను టైప్ చేయండి...' : 'Type your symptoms...'}
            disabled={loading}
          />
          <button
            className="btn btn-primary"
            onClick={() => sendMessage(inputMessage)}
            disabled={loading || !inputMessage.trim()}
          >
            {member?.language === 'Telugu' ? 'పంపండి' : 'Send'}
          </button>
        </div>
      </div>

      <div className="disclaimer">
        <strong>గమనిక / Disclaimer:</strong> ఇది వైద్య నిర్ధారణ కాదు. 
        This is NOT a medical diagnosis. Please consult a doctor for proper medical advice.
      </div>
    </div>
  );
};

export default Chat;
