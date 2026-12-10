import { Link, useLocation, useNavigate } from 'react-router-dom';
import { currentUser, signOut } from '../services/api';
export default function Navbar() {
  const navigate = useNavigate();
  useLocation();
  const user = currentUser();
  return <header><nav><Link className="brand" to="/">Assignment Desk</Link>
    {user ? <div className="nav-actions"><span>{user.name}</span>
      <button className="secondary" onClick={() => { signOut(); navigate('/login'); }}>Log out</button></div>
      : <span className="nav-note">Academic portal</span>}
  </nav></header>;
}
