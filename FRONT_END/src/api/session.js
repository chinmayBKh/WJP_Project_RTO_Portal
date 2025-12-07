export function getAuth() {
  try {
    const raw = localStorage.getItem('rto_auth');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}


