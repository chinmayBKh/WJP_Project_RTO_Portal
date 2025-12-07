import { useEffect, useState } from 'react';
import http from '../../api/http';

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  const load = async () => {
    setLoading(true);
    setErr('');
    try {
      const res = await http.get('/api/users/all');
      const list = res.data.data || res.data || [];
      setUsers(list);
    } catch (e) {
      setErr(e.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await http.delete(`/api/users/${id}`);
      await load();
    } catch (e) {
      alert(e.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="card">
      <h1 className="page-title">User Management</h1>
      {loading ? (
        <p className="muted">Loading…</p>
      ) : err ? (
        <div className="error">{err}</div>
      ) : users.length === 0 ? (
        <p className="muted">No users found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.userId}>
                <td>{u.userId}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.mobile}</td>
                <td>
                  <button
                    className="btn small secondary"
                    type="button"
                    onClick={() => remove(u.userId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminUsers;


