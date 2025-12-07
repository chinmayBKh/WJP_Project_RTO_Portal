import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RoleRoute({ allowed, children }) {
  const { role } = useAuth();

  if (!role || !allowed.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default RoleRoute;


