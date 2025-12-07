import { useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function VehicleApply() {
  const { userId } = useAuth();
  const [form, setForm] = useState({
    ownerName: '',
    aadhaar: '',
    address: '',
    vehicleType: '',
    brand: '',
    model: '',
    engineNo: '',
    chassisNo: ''
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    setLoading(true);
    try {
      const payload = {
        ...form,
        userId
      };
      await http.post('/api/vehicle/apply', payload);
      setMsg('Application submitted successfully');
      setForm({
        ownerName: '',
        aadhaar: '',
        address: '',
        vehicleType: '',
        brand: '',
        model: '',
        engineNo: '',
        chassisNo: ''
      });
    } catch (e2) {
      setErr(e2.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h1 className="page-title">Vehicle Registration Application</h1>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row-inline">
          <div className="form-row">
            <label>Owner Name</label>
            <input
              name="ownerName"
              value={form.ownerName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>Aadhaar</label>
            <input
              name="aadhaar"
              value={form.aadhaar}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="form-row">
          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} required />
        </div>
        <div className="form-row-inline">
          <div className="form-row">
            <label>Vehicle Type</label>
            <input
              name="vehicleType"
              value={form.vehicleType}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>Brand</label>
            <input name="brand" value={form.brand} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Model</label>
            <input name="model" value={form.model} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-row-inline">
          <div className="form-row">
            <label>Engine No</label>
            <input
              name="engineNo"
              value={form.engineNo}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>Chassis No</label>
            <input
              name="chassisNo"
              value={form.chassisNo}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        {msg && <div style={{ color: '#15803d', fontSize: '0.85rem' }}>{msg}</div>}
        {err && <div className="error">{err}</div>}
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Submitting…' : 'Submit Application'}
        </button>
      </form>
    </div>
  );
}

export default VehicleApply;


