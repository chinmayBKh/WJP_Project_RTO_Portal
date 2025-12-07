import { useState } from 'react';
import http from '../../api/http';

function AdminOfficers() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    rtoLocation: ''
  });
  const [searchId, setSearchId] = useState('');
  const [officer, setOfficer] = useState(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const createOfficer = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await http.post('/api/officer/register', form);
      setMsg('Officer created successfully');
      setForm({ name: '', email: '', password: '', rtoLocation: '' });
    } catch (e2) {
      setErr(e2.response?.data?.message || 'Failed to create officer');
    }
  };

  const loadOfficer = async () => {
    setMsg('');
    setErr('');
    try {
      const res = await http.get(`/api/officer/${searchId}`);
      const dto = res.data.data || res.data;
      setOfficer(dto);
    } catch (e2) {
      setErr(e2.response?.data?.message || 'Officer not found');
      setOfficer(null);
    }
  };

  return (
    <div className="grid" style={{ gap: '1.5rem' }}>
      <div className="card">
        <h1 className="page-title">Create Officer</h1>
        <form className="form" onSubmit={createOfficer}>
          <div className="form-row">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>RTO Location</label>
            <input
              name="rtoLocation"
              value={form.rtoLocation}
              onChange={handleChange}
              required
            />
          </div>
          {msg && <div style={{ color: '#15803d', fontSize: '0.85rem' }}>{msg}</div>}
          {err && <div className="error">{err}</div>}
          <button className="btn" type="submit">
            Create Officer
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Find Officer by ID</h2>
        <div className="form-row-inline">
          <div className="form-row">
            <label>Officer ID</label>
            <input value={searchId} onChange={(e) => setSearchId(e.target.value)} />
          </div>
          <button
            className="btn"
            type="button"
            onClick={loadOfficer}
            disabled={!searchId}
          >
            Load
          </button>
        </div>
        {officer && (
          <div style={{ marginTop: '1rem' }}>
            <p className="muted">
              Name: <strong>{officer.name}</strong>
            </p>
            <p className="muted">
              Email: <strong>{officer.email}</strong>
            </p>
            <p className="muted">
              Location: <strong>{officer.rtoLocation}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminOfficers;


