import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useForm } from '../hooks';

const Login = () => {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { values, errors, touched, handleChange, handleBlur } = useForm(
    { email: '', password: '' },
    {
      email: (v) => (!v ? 'Email is required' : ''),
      password: (v) => (!v ? 'Password is required' : '')
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await authAPI.login(values);
      const { token, member } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('member', JSON.stringify(member));
      
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '60px' }}>
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#1f2937' }}>
          లాగిన్ / Login
        </h2>

        {error && (
          <div className="error" style={{ marginBottom: '16px', padding: '12px', background: '#fee2e2', borderRadius: '8px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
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
            <label className="label">Password / పాస్‌వర్డ్</label>
            <input
              type="password"
              name="password"
              className="input"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your password"
            />
            {touched.password && errors.password && <div className="error">{errors.password}</div>}
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
            లాగిన్ / Login
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '24px', color: '#6b7280' }}>
          ఇంకా రిజిస్టర్ చేయలేదా?{' '}
          <Link to="/register" style={{ color: '#2563eb', fontWeight: '500' }}>
            రిజిస్టర్ / Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
