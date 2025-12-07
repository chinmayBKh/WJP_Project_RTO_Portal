import { useEffect, useState } from 'react';
import http from '../../api/http';

function OfficerApplications() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [docs, setDocs] = useState([]);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  const load = async () => {
    setLoading(true);
    setErr('');
    try {
      const res = await http.get('/api/officer/applications/pending');
      setItems(res.data || []);
    } catch (e) {
      setErr(e.response?.data?.message || 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSelect = async (app) => {
    setSelected(app);
    setDocs([]);
    try {
      const res = await http.get(`/api/documents/app/${app.appId}`);
      setDocs(res.data || []);
    } catch {
      setDocs([]);
    }
  };

  const approve = async (appId) => {
    await http.post(`/api/officer/applications/${appId}/approve`);
    await load();
    setSelected(null);
  };

  const reject = async (appId) => {
    await http.post(`/api/officer/applications/${appId}/reject`, null, {
      params: { reason }
    });
    setReason('');
    await load();
    setSelected(null);
  };

  return (
    <div className="grid" style={{ gap: '1.5rem' }}>
      <div className="card">
        <h1 className="page-title">Pending Vehicle Applications</h1>
        {loading ? (
          <p className="muted">Loading…</p>
        ) : err ? (
          <div className="error">{err}</div>
        ) : items.length === 0 ? (
          <p className="muted">No pending applications.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Owner</th>
                <th>Vehicle</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.appId}>
                  <td>{a.appId}</td>
                  <td>{a.ownerName}</td>
                  <td>
                    {a.brand} {a.model} ({a.vehicleType})
                  </td>
                  <td>
                    <button
                      className="btn small"
                      type="button"
                      onClick={() => handleSelect(a)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selected && (
        <div className="card">
          <h2>Application #{selected.appId}</h2>
          <p className="muted">
            Owner: <strong>{selected.ownerName}</strong>
          </p>
          <p className="muted">
            Vehicle: {selected.brand} {selected.model} ({selected.vehicleType})
          </p>
          <p className="muted">
            Engine/Chassis: {selected.engineNo} / {selected.chassisNo}
          </p>
          <h3>Documents</h3>
          {docs.length === 0 ? (
            <p className="muted">No documents found.</p>
          ) : (
            <ul>
              {docs.map((d) => (
                <li key={d.id}>
                  {d.type}: <a href={d.url}>{d.url}</a>
                </li>
              ))}
            </ul>
          )}
          <div style={{ marginTop: '0.75rem' }}>
            <button
              className="btn small"
              type="button"
              onClick={() => approve(selected.appId)}
            >
              Approve
            </button>
            <div className="form-row" style={{ marginTop: '0.75rem' }}>
              <label>Rejection Reason</label>
              <input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason if rejecting"
              />
            </div>
            <button
              className="btn small secondary"
              type="button"
              onClick={() => reject(selected.appId)}
              disabled={!reason}
              style={{ marginTop: '0.5rem' }}
            >
              Reject
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default OfficerApplications;


