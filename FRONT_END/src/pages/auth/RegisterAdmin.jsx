import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import http from '../../api/http';

function RegisterAdmin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{6,}$/;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (e.target.name === 'email') {
      setEmailError(emailRegex.test(e.target.value) ? '' : 'Invalid email format.');
    }

    if (e.target.name === 'password') {
      setPasswordError(
        passwordRegex.test(e.target.value)
          ? ''
          : 'Password must be 6+ characters, include 1 number and 1 special character'
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (emailError || passwordError) return;

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await http.post('/api/admin/register', form);
      setSuccess('Admin registered. You can now login.');
      setTimeout(() => navigate('/login/admin'), 800);
    } catch (err) {
      if (err.response) {
        const status = err.response.status;
        if (status === 400) {
          setError(err.response.data?.message || 'Invalid registration data');
        } else if (status === 409) {
          setError('Email already exists');
        } else if (status >= 500) {
          setError('Server error. Please try again later');
        } else {
          setError(err.response.data?.message || 'Registration failed');
        }
      } else if (err.request) {
        setError('Network error. Please check your connection');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow p-4 mt-4" style={{ maxWidth: 480, margin: 'auto' }}>
      <h2 className="text-center mb-3">Admin Registration</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className={`form-control ${emailError && 'is-invalid'}`} name="email" value={form.email} onChange={handleChange} required />
          {emailError && <div className="invalid-feedback">{emailError}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className={`form-control ${passwordError && 'is-invalid'}`} name="password" value={form.password} onChange={handleChange} required />
          {passwordError && <div className="invalid-feedback">{passwordError}</div>}
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <button className="btn btn-primary w-100" disabled={loading || emailError || passwordError}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
}

export default RegisterAdmin;
