import { useEffect, useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function AppointmentPage() {
  const { userId } = useAuth();
  const [form, setForm] = useState({
    serviceType: '',
    appointmentDate: '',
    timeSlot: ''
  });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const load = async () => {
    try {
      const res = await http.get(`/api/appointments/user/${userId}`);
      setItems(res.data || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) load();
  }, [userId]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await http.post('/api/appointments/book', {
        ...form,
        userId
      });
      setMsg('Appointment booked');
      setForm({ serviceType: '', appointmentDate: '', timeSlot: '' });
      load();
    } catch (e2) {
      setErr(e2.response?.data?.message || 'Failed to book appointment');
    }
  };

  return (
    <div className="grid" style={{ gap: '1.5rem' }}>
      <div className="card">
        <h1 className="page-title">Book Appointment</h1>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Service Type</label>
            <input
              name="serviceType"
              value={form.serviceType}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row-inline">
            <div className="form-row">
              <label>Date</label>
              <input
                type="date"
                name="appointmentDate"
                value={form.appointmentDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label>Time Slot</label>
              <input
                name="timeSlot"
                value={form.timeSlot}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          {msg && <div style={{ color: '#15803d', fontSize: '0.85rem' }}>{msg}</div>}
          {err && <div className="error">{err}</div>}
          <button className="btn" type="submit">
            Book
          </button>
        </form>
      </div>

      <div className="card">
        <h2>My Appointments</h2>
        {loading ? (
          <p className="muted">Loading…</p>
        ) : items.length === 0 ? (
          <p className="muted">No appointments found.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.serviceType}</td>
                  <td>{a.appointmentDate}</td>
                  <td>{a.timeSlot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AppointmentPage;


