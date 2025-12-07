import { useEffect, useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function CitizenProfile() {
  const { userId } = useAuth();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', mobile: '' });
  const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '' });
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await http.get(`/api/users/${userId}`);
        const dto = res.data.data || res.data;
        setUser(dto);
        setForm({
          name: dto.name,
          email: dto.email,
          mobile: dto.mobile
        });
      } catch (e) {
        setErr('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    if (userId) load();
  }, [userId]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await http.put(`/api/users/${userId}`, form);
      setMsg('Profile updated');
    } catch (e) {
      setErr('Failed to update profile');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await http.put(`/api/users/${userId}/password`, passwords);
      setMsg('Password changed');
      setPasswords({ oldPassword: '', newPassword: '' });
    } catch {
      setErr('Failed to change password');
    }
  };

  if (loading) return <div className="card">Loading profile…</div>;

  return (
    <div className="grid" style={{ gap: '1.5rem' }}>
      <div className="card">
        <h1 className="page-title">Profile</h1>
        <form className="form" onSubmit={handleSave}>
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
            <label>Mobile</label>
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              required
            />
          </div>
          {msg && <div style={{ color: '#15803d', fontSize: '0.85rem' }}>{msg}</div>}
          {err && <div className="error">{err}</div>}
          <button className="btn" type="submit">
            Save
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Change Password</h2>
        <form className="form" onSubmit={handlePasswordChange}>
          <div className="form-row">
            <label>Old Password</label>
            <input
              type="password"
              value={passwords.oldPassword}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, oldPassword: e.target.value }))
              }
              required
            />
          </div>
          <div className="form-row">
            <label>New Password</label>
            <input
              type="password"
              value={passwords.newPassword}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, newPassword: e.target.value }))
              }
              required
            />
          </div>
          <button className="btn" type="submit">
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default CitizenProfile;


