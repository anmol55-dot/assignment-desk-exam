import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { currentUser } from './services/api';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';

export default function App() {
  useLocation();
  const user = currentUser();
  const home = user ? '/' + user.role : '/login';
  return <><Navbar /><main><Routes>
    <Route path="/login" element={user ? <Navigate replace to={home} /> : <Login />} />
    <Route path="/register" element={user ? <Navigate replace to={home} /> : <Register />} />
    <Route path="/student" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
    <Route path="/faculty" element={<ProtectedRoute role="faculty"><FacultyDashboard /></ProtectedRoute>} />
    <Route path="*" element={<Navigate replace to={home} />} />
  </Routes></main></>;
}
