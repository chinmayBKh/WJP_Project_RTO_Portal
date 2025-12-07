import { useEffect, useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function VehicleList() {
  const { userId } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await http.get('/api/vehicle/all');
        const list = res.data || [];
        setItems(list.filter((v) => v.userId === userId));
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    if (userId) load();
  }, [userId]);

  if (loading) return <div className="card">Loading vehicle applications…</div>;

  return (
    <div className="card">
      <h1 className="page-title">My Vehicle Applications</h1>
      {items.length === 0 ? (
        <p className="muted">No applications found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Vehicle</th>
              <th>Engine / Chassis</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((v) => (
              <tr key={v.appId}>
                <td>{v.appId}</td>
                <td>
                  {v.brand} {v.model} ({v.vehicleType})
                </td>
                <td>
                  {v.engineNo} / {v.chassisNo}
                </td>
                <td>
                  <span className={`badge ${v.status?.toLowerCase() || ''}`}>
                    {v.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default VehicleList;


