import { useState } from 'react';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';

function DocumentsPage() {
  const { userId } = useAuth();
  const [aadhaar, setAadhaar] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const upload = async (type) => {
    setMsg('');
    setErr('');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', type === 'aadhaar' ? aadhaar : photo);
      const url =
        type === 'aadhaar'
          ? `/api/users/${userId}/upload/aadhaar`
          : `/api/users/${userId}/upload/photo`;
      await http.post(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMsg(`${type === 'aadhaar' ? 'Aadhaar' : 'Photo'} uploaded successfully`);
    } catch (e2) {
      setErr(e2.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h1 className="page-title">Documents</h1>
      <div className="grid" style={{ gap: '1rem' }}>
        <div>
          <h3>Aadhaar</h3>
          <input type="file" onChange={(e) => setAadhaar(e.target.files[0])} />
          <button
            className="btn small"
            style={{ marginTop: '0.5rem' }}
            onClick={() => upload('aadhaar')}
            disabled={!aadhaar || loading}
          >
            Upload Aadhaar
          </button>
        </div>
        <div>
          <h3>Photo</h3>
          <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
          <button
            className="btn small"
            style={{ marginTop: '0.5rem' }}
            onClick={() => upload('photo')}
            disabled={!photo || loading}
          >
            Upload Photo
          </button>
        </div>
      </div>
      {msg && <div style={{ color: '#15803d', fontSize: '0.85rem', marginTop: '0.75rem' }}>{msg}</div>}
      {err && <div className="error" style={{ marginTop: '0.5rem' }}>{err}</div>}
    </div>
  );
}

export default DocumentsPage;


