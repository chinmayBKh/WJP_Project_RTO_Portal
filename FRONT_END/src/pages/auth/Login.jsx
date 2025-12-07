import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

const endpoints = {
  user: '/api/users/login',
  officer: '/api/officer/login',
  admin: '/api/admin/login'
};

function Login() {
  const { roleType } = useParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Validation: Min 6 chars + one special char
  const passwordRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;

  const validateForm = () => {
    let valid = true;

    if (!email.trim()) {
      setEmailError('Email is required.');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password.trim()) {
      setPasswordError('Password is required.');
      valid = false;
    } else if (!passwordRegex.test(password)) {
      setPasswordError('Password must be at least 6 characters and contain one special character.');
      valid = false;
    } else {
      setPasswordError('');
    }

    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!validateForm()) return;

    setLoading(true);

    try {
      if (!endpoints[roleType]) {
        throw new Error(`Invalid role type: ${roleType}`);
      }

      const payload = { email, password };
      const res = await http.post(endpoints[roleType], payload);

      let token;
      if (roleType === 'user') {
        token = res.data.data;
      } else if (roleType === 'officer') {
        token = res.data.data?.token;
      } else {
        token = res.data.token || res.data.data?.token;
      }

      if (!token || typeof token !== 'string') {
        throw new Error(`Authentication failed: Invalid token received for ${roleType}`);
      }

      // ✅ FIXED ROLE MAPPING TO MATCH SPRING SECURITY
      const appRole =
        roleType === 'user' ? 'citizen' : // Backend expects 'citizen'
        roleType === 'officer' ? 'officer' :
        'admin';

      login(token, appRole);

      // Navigate based on role
      navigate(`/${appRole}`);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Login failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="card shadow p-4 mt-5"
      style={{ maxWidth: "450px", margin: "0 auto", borderRadius: "12px" }}
    >
      <h3 className="text-center fw-bold mb-4">
        {roleType === 'user'
          ? 'Citizen Login'
          : roleType === 'officer'
          ? 'Officer Login'
          : 'Admin Login'}
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            type="email"
            className={`form-control border-primary ${emailError && "is-invalid"}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {emailError && <div className="invalid-feedback">{emailError}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <input
            type="password"
            className={`form-control border-primary ${passwordError && "is-invalid"}`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {passwordError && <div className="invalid-feedback">{passwordError}</div>}
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <button 
          type="submit" 
          className="btn btn-primary w-100 fw-bold" 
          disabled={loading}
        >
          {loading ? 'Signing in… 🕓' : 'Login'}
        </button>
      </form>
    </div>
  );
}

export default Login;
