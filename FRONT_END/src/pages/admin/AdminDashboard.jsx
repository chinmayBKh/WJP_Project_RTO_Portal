import { useEffect, useState } from 'react';
import http from '../../api/http';

function AdminDashboard() {
  const [userCount, setUserCount] = useState(0);
  const [vehicleCount, setVehicleCount] = useState(0);
  const [pendingVehicle, setPendingVehicle] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [usersRes, vehicleRes] = await Promise.allSettled([
          http.get('/api/users/all'),
          http.get('/api/vehicle/all')
        ]);

        if (usersRes.status === 'fulfilled') {
          const users = usersRes.value.data.data || usersRes.value.data || [];
          setUserCount(users.length);
        } else {
          console.error('Failed to load users:', usersRes.reason);
        }
        if (vehicleRes.status === 'fulfilled') {
          const vehicles = vehicleRes.value.data || [];
          setVehicleCount(vehicles.length);
          setPendingVehicle(vehicles.filter((v) => v.status === 'PENDING').length);
        } else {
          console.error('Failed to load vehicles:', vehicleRes.reason);
        }
      } catch (error) {
        console.error('Dashboard load error:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="card">Loading admin dashboard…</div>;

  return (
    <div className="grid grid-3">
      <div className="card">
        <h2>Total Users</h2>
        <p className="muted">
          Citizens registered: <strong>{userCount}</strong>
        </p>
      </div>
      <div className="card">
        <h2>Vehicle Applications</h2>
        <p className="muted">
          Total: <strong>{vehicleCount}</strong>
        </p>
        <p className="muted">
          Pending: <strong>{pendingVehicle}</strong>
        </p>
      </div>
      <div className="card">
        <h2>Licenses</h2>
        <p className="muted">
          TODO: add global license stats once a suitable backend list endpoint exists.
        </p>
      </div>
    </div>
  );
}

export default AdminDashboard;


