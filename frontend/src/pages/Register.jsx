import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useForm } from '../hooks';

const Register = () => {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const { values, errors, touched, handleChange, handleBlur, reset } = useForm(
    {
      name: '',
      email: '',
      phone: '',
      age: '',
      gender: 'Male',
      password: '',
      confirmPassword: '',
      language: 'Telugu'
    },
    {
      name: (v) => (!v ? 'Name is required' : ''),
      email: (v) => (!v ? 'Email is required' : ''),
      phone: (v) => (!v ? 'Phone is required' : ''),
      age: (v) => (!v ? 'Age is required' : ''),
      password: (v) => (!v ? 'Password is required' : v.length < 6 ? 'Password must be at least 6 characters' : ''),
      confirmPassword: (v) => (v !== values.password ? 'Passwords do not match' : '')
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('=== REGISTER FORM SUBMITTED ===');
    console.log('Form values:', values);
    setError('');
    setSuccess('');

    if (!values.name || !values.email || !values.phone || !values.age || !values.password) {
      const msg = 'Please fill all required fields';
      console.log(msg);
      setError(msg);
      return;
    }

    if (values.password !== values.confirmPassword) {
      const msg = 'Passwords do not match';
      console.log(msg);
      setError(msg);
      return;
    }

    try {
      console.log('Calling register API...');
      const payload = {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        age: parseInt(values.age),
        gender: values.gender,
        password: values.password,
        language: values.language
      };
      console.log('Payload:', payload);
      
      const response = await authAPI.register(payload);
      console.log('Register response:', response.data);
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login', { state: { message: 'Registration successful! Please login.' } });
        reset();
      }, 1500);
    } catch (err) {
      console.error('Register error:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Registration failed. Please try again.';
      setError(errorMsg);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '500px', marginTop: '40px' }}>
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#1f2937' }}>
          రిజిస్టర్ / Register
        </h2>

        {error && (
          <div className="error" style={{ marginBottom: '16px', padding: '12px', background: '#fee2e2', borderRadius: '8px' }}>
            {error}
          </div>
        )}

        {success && (
          <div className="success" style={{ marginBottom: '16px', padding: '12px', background: '#d1fae5', borderRadius: '8px' }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div>
            <label className="label">Name / పేరు</label>
            <input
              type="text"
              name="name"
              className="input"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your name"
            />
            {touched.name && errors.name && <div className="error">{errors.name}</div>}
          </div>

          <div>
            <label className="label">Email / ఇమెయిల్</label>
            <input
              type="email"
              name="email"
              className="input"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your email"
            />
            {touched.email && errors.email && <div className="error">{errors.email}</div>}
          </div>

          <div>
            <label className="label">Phone / ఫోన్ నంబర్</label>
            <input
              type="tel"
              name="phone"
              className="input"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your phone number"
            />
            {touched.phone && errors.phone && <div className="error">{errors.phone}</div>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label className="label">Age / వయస్సు</label>
              <input
                type="number"
                name="age"
                className="input"
                value={values.age}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Age"
                min="1"
                max="120"
              />
              {touched.age && errors.age && <div className="error">{errors.age}</div>}
            </div>

            <div>
              <label className="label">Gender / లింగం</label>
              <select
                name="gender"
                className="input"
                value={values.gender}
                onChange={handleChange}
              >
                <option value="Male">Male / పురుషుడు</option>
                <option value="Female">Female / స్త్రీ</option>
                <option value="Other">Other / ఇతర</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label">Language / భాష</label>
            <select
              name="language"
              className="input"
              value={values.language}
              onChange={handleChange}
            >
              <option value="Telugu">తెలుగు / Telugu</option>
              <option value="English">English</option>
            </select>
          </div>

          <div>
            <label className="label">Password / పాస్‌వర్డ్</label>
            <input
              type="password"
              name="password"
              className="input"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Create a password"
            />
            {touched.password && errors.password && <div className="error">{errors.password}</div>}
          </div>

          <div>
            <label className="label">Confirm Password / పాస్‌వర్డ్ నిర్ధారించండి</label>
            <input
              type="password"
              name="confirmPassword"
              className="input"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Confirm your password"
            />
            {touched.confirmPassword && errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
            రిజిస్టర్ / Register
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '24px', color: '#6b7280' }}>
          ఇప్పుడు అకౌంట్ ఉందా?{' '}
          <Link to="/login" style={{ color: '#2563eb', fontWeight: '500' }}>
            లాగిన్ / Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
