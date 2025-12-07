import { useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function LicenseApply() {
  const { userId } = useAuth();
  const [applicationType, setApplicationType] = useState('NEW');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    setLoading(true);
    try {
      await http.post('/api/license/apply', {
        userId,
        applicationType
      });
      setMsg('License application submitted');
    } catch (e2) {
      setErr(e2.response?.data?.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420 }}>
      <h1 className="page-title">Driving License Application</h1>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Application Type</label>
          <select
            value={applicationType}
            onChange={(e) => setApplicationType(e.target.value)}
          >
            <option value="NEW">NEW</option>
            <option value="RENEWAL">RENEWAL</option>
            <option value="DUPLICATE">DUPLICATE</option>
          </select>
        </div>
        {msg && <div style={{ color: '#15803d', fontSize: '0.85rem' }}>{msg}</div>}
        {err && <div className="error">{err}</div>}
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Submitting…' : 'Submit'}
        </button>
      </form>
    </div>
  );
}

export default LicenseApply;


