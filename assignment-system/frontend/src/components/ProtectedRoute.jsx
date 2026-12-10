import { Navigate } from 'react-router-dom';
import { currentUser } from '../services/api';
export default function ProtectedRoute({ role, children }) {
  const user = currentUser();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={'/' + user.role} replace />;
  return children;
}
