import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <section className="hero">
        <h1>ఆరోగ్య సహాయకుడు</h1>
        <p>Arogya Sahayak - AI Symptom Checker for Rural Andhra Pradesh</p>
        <p style={{ fontSize: '1rem', marginBottom: '24px', opacity: 0.8 }}>
          మీ ఆరోగ్య లక్షణాలను అర్థం చేసుకోవడానికి సహాయం
        </p>
        <div className="hero-buttons">
          <Link to="/register" className="btn btn-secondary">ప్రారంభించండి / Start</Link>
          <Link to="/login" className="btn btn-primary">లాగిన్ / Login</Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">🩺</div>
          <h3>లక్షణాలను చెప్పండి</h3>
          <p>Describe your symptoms in Telugu or English and get instant guidance</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏥</div>
          <h3>ఆరోగ్య మార్గదర్శకం</h3>
          <p>Get safe health guidance and recommendations for nearby PHC</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🚑</div>
          <h3>PHC సహాయం</h3>
          <p>Find Primary Health Centres in West Godavari district</p>
        </div>
      </section>

      <div className="disclaimer">
        <strong>గమనిక / Disclaimer:</strong> ఈ సేవ వైద్య నిర్ధారణ లేదా వైద్యుని ప్రత్యామ్నాయం కాదు. 
        This service does not provide medical diagnosis or replace a doctor.
      </div>
    </div>
  );
};

export default Home;
