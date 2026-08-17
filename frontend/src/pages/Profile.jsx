import { useState } from 'react';
import { memberAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useProtectedRoute } from '../hooks';

const Profile = () => {
  const protectedRoute = useProtectedRoute();
  const { member, login, logout } = useAuth();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: member?.name || '',
    phone: member?.phone || '',
    age: member?.age || '',
    gender: member?.gender || 'Male',
    language: member?.language || 'Telugu'
  });

  if (!protectedRoute) return null;

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await memberAPI.updateProfile(formData);
      const updatedMember = { ...member, ...response.data.member };
      localStorage.setItem('member', JSON.stringify(updatedMember));
      setMessage('Profile updated successfully');
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      return;
    }

    try {
      await memberAPI.deleteProfile();
      logout();
      window.location.href = '/';
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete account');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '600px', marginTop: '20px' }}>
      <div className="card">
        <h2 style={{ marginBottom: '24px', color: '#1f2937' }}>
          {member?.language === 'Telugu' ? 'ప్రొఫైల్ సెట్టింగ్‌లు' : 'Profile Settings'}
        </h2>

        {message && (
          <div className="success" style={{ marginBottom: '16px', padding: '12px', background: '#d1fae5', borderRadius: '8px' }}>
            {message}
          </div>
        )}

        {error && (
          <div className="error" style={{ marginBottom: '16px', padding: '12px', background: '#fee2e2', borderRadius: '8px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div>
            <label className="label">Name / పేరు</label>
            <input
              type="text"
              name="name"
              className="input"
              value={formData.name}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <div>
            <label className="label">Email / ఇమెయిల్</label>
            <input
              type="email"
              className="input"
              value={member?.email || ''}
              disabled
              style={{ background: '#f3f4f6' }}
            />
          </div>

          <div>
            <label className="label">Phone / ఫోన్</label>
            <input
              type="tel"
              name="phone"
              className="input"
              value={formData.phone}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label className="label">Age / వయస్సు</label>
              <input
                type="number"
                name="age"
                className="input"
                value={formData.age}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div>
              <label className="label">Gender / లింగం</label>
              <select
                name="gender"
                className="input"
                value={formData.gender}
                onChange={handleChange}
                disabled={!editing}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label">Language / భాష</label>
            <select
              name="language"
              className="input"
              value={formData.language}
              onChange={handleChange}
              disabled={!editing}
            >
              <option value="Telugu">తెలుగు / Telugu</option>
              <option value="English">English</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            {editing ? (
              <>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Save Changes
                </button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setEditing(false)}>
                  Cancel
                </button>
              </>
            ) : (
              <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={() => setEditing(true)}>
                {member?.language === 'Telugu' ? 'ప్రొఫైల్ మార్చండి' : 'Edit Profile'}
              </button>
            )}
          </div>
        </form>

        <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #e5e7eb' }}>
          <h3 style={{ color: '#dc2626', marginBottom: '16px' }}>
            {member?.language === 'Telugu' ? 'అకౌంట్ తొలగింపు' : 'Delete Account'}
          </h3>
          <p style={{ color: '#6b7280', marginBottom: '16px', fontSize: '14px' }}>
            {member?.language === 'Telugu'
              ? 'మీ అకౌంట్ ను తొలగించి, అన్ని డేటాను శుద్ధి చేయగలరు. ఇది తిరిగి స్థిరం చేయబడలేదు.'
              : 'Permanently delete your account and all associated data. This action cannot be undone.'}
          </p>
          <button onClick={handleDelete} className="btn btn-danger" style={{ width: '100%' }}>
            {member?.language === 'Telugu' ? 'అకౌంట్ తొలగించండి' : 'Delete Account'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
