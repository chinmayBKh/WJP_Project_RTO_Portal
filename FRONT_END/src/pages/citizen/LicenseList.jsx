import { useEffect, useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function LicenseList() {
  const { userId } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await http.get(`/api/license/user/${userId}`);
        setItems(res.data || []);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    if (userId) load();
  }, [userId]);

  if (loading) return <div className="card">Loading license applications…</div>;

  return (
    <div className="card">
      <h1 className="page-title">My License Applications</h1>
      {items.length === 0 ? (
        <p className="muted">No license applications yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Status</th>
              <th>Test Result</th>
              <th>Payment</th>
            </tr>
          </thead>
          <tbody>
            {items.map((l) => (
              <tr key={l.id}>
                <td>{l.id}</td>
                <td>{l.applicationType}</td>
                <td>
                  <span className={`badge ${l.status?.toLowerCase() || ''}`}>
                    {l.status}
                  </span>
                </td>
                <td>{l.testResult || 'N/A'}</td>
                <td>{l.paymentStatus ? 'Paid' : 'Pending'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LicenseList;


