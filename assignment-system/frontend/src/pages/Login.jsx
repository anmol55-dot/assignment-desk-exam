import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api, errorMessage } from '../services/api';
export default function Login() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function login(event) {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const { data } = await api.post('/auth/login', Object.fromEntries(new FormData(event.target)));
      sessionStorage.setItem('token', data.token);
      sessionStorage.setItem('user', JSON.stringify(data.user));
      navigate('/' + data.user.role, { replace: true });
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  return <section className="auth card"><p className="eyebrow">Account access</p><h1>Sign in</h1>
    <p className="intro">Use your student or faculty account to continue.</p>
    {params.has('registered') && <p role="status">Account created. You can now sign in.</p>}
    {params.has('expired') && <p role="alert">Your session ended. Please sign in again.</p>}
    {!import.meta.env.VITE_API_URL && <p role="alert">The assignment server is not connected yet. Please check back shortly.</p>}
    <form onSubmit={login}><label>Email<input type="email" name="email" autoComplete="username" required /></label>
    <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
    {error && <p role="alert">{error}</p>}<button disabled={busy || !import.meta.env.VITE_API_URL}>{busy ? 'Signing in…' : 'Sign in'}</button></form>
    <p className="foot">New student? <Link to="/register">Create an account</Link></p></section>;
}
