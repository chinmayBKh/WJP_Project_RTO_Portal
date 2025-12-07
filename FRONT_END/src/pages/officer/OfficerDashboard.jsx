import { useEffect, useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function OfficerDashboard() {
  const { userId } = useAuth();
  const [officer, setOfficer] = useState(null);
  const [pending, setPending] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (userId) {
          const [officerRes, pendingRes] = await Promise.allSettled([
            http.get(`/api/officer/${userId}`),
            http.get('/api/officer/applications/pending')
          ]);

          if (officerRes.status === 'fulfilled') {
            const dto = officerRes.value.data.data || officerRes.value.data;
            setOfficer(dto);
          }
          if (pendingRes.status === 'fulfilled') {
            const list = pendingRes.value.data || [];
            setPending(list.length);
          }
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [userId]);

  if (loading) return <div className="card">Loading officer dashboard…</div>;

  return (
    <div className="grid grid-3">
      <div className="card">
        <h2>Profile</h2>
        {officer ? (
          <>
            <p className="muted">
              Name: <strong>{officer.name}</strong>
            </p>
            <p className="muted">
              Email: <strong>{officer.email}</strong>
            </p>
            <p className="muted">
              Location: <strong>{officer.rtoLocation}</strong>
            </p>
          </>
        ) : (
          <p className="muted">Officer details not found.</p>
        )}
      </div>

      <div className="card">
        <h2>Pending Vehicle Applications</h2>
        <p className="muted">
          You have <strong>{pending}</strong> applications waiting for review.
        </p>
      </div>

      <div className="card">
        <h2>Quick Actions</h2>
        <p className="muted">Use the Applications and Licenses sections to manage requests.</p>
      </div>
    </div>
  );
}

export default OfficerDashboard;


