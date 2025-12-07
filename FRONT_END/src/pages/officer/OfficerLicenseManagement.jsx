import { useState } from 'react';
import http from '../../api/http';

function OfficerLicenseManagement() {
  const [appId, setAppId] = useState('');
  const [license, setLicense] = useState(null);
  const [status, setStatus] = useState('');
  const [result, setResult] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const load = async () => {
    setMsg('');
    setErr('');
    try {
      const res = await http.get(`/api/license/application/${appId}`);
      setLicense(res.data || null);
      setStatus(res.data.status || '');
      setResult(res.data.testResult || '');
    } catch (e) {
      setErr(e.response?.data?.message || 'Failed to load application');
      setLicense(null);
    }
  };

  const updateStatus = async () => {
    setMsg('');
    setErr('');
    try {
      const res = await http.put(`/api/license/${appId}/status`, null, {
        params: { status }
      });
      setLicense(res.data);
      setMsg('Status updated');
    } catch (e) {
      setErr(e.response?.data?.message || 'Failed to update status');
    }
  };

  const updateResult = async () => {
    setMsg('');
    setErr('');
    try {
      const res = await http.put(`/api/license/${appId}/test-result`, null, {
        params: { result }
      });
      setLicense(res.data);
      setMsg('Test result updated');
    } catch (e) {
      setErr(e.response?.data?.message || 'Failed to update test result');
    }
  };

  return (
    <div className="card">
      <h1 className="page-title">License Application Management</h1>
      <div className="form-row-inline">
        <div className="form-row">
          <label>Application ID</label>
          <input value={appId} onChange={(e) => setAppId(e.target.value)} />
        </div>
        <button className="btn" type="button" onClick={load} disabled={!appId}>
          Load
        </button>
      </div>
      {err && <div className="error" style={{ marginTop: '0.5rem' }}>{err}</div>}
      {license && (
        <div style={{ marginTop: '1rem' }}>
          <p className="muted">
            User ID: <strong>{license.userId}</strong>
          </p>
          <p className="muted">
            Type: <strong>{license.applicationType}</strong>
          </p>
          <p className="muted">
            Status:{' '}
            <span className={`badge ${license.status?.toLowerCase() || ''}`}>
              {license.status}
            </span>
          </p>
          <p className="muted">
            Test Result: <strong>{license.testResult || 'N/A'}</strong>
          </p>
          <div className="grid" style={{ marginTop: '1rem', gap: '1rem' }}>
            <div>
              <h3>Update Status</h3>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="">Select status</option>
                <option value="PENDING">PENDING</option>
                <option value="APPROVED">APPROVED</option>
                <option value="REJECTED">REJECTED</option>
              </select>
              <button
                className="btn small"
                type="button"
                onClick={updateStatus}
                style={{ marginLeft: '0.5rem' }}
                disabled={!status}
              >
                Save
              </button>
            </div>
            <div>
              <h3>Update Test Result</h3>
              <select value={result} onChange={(e) => setResult(e.target.value)}>
                <option value="">Select result</option>
                <option value="PASS">PASS</option>
                <option value="FAIL">FAIL</option>
              </select>
              <button
                className="btn small"
                type="button"
                onClick={updateResult}
                style={{ marginLeft: '0.5rem' }}
                disabled={!result}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      {msg && <div style={{ color: '#15803d', fontSize: '0.85rem', marginTop: '0.75rem' }}>{msg}</div>}
    </div>
  );
}

export default OfficerLicenseManagement;


