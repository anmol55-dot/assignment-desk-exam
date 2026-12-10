import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, errorMessage } from '../services/api';
export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function register(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      await api.post('/auth/register', Object.fromEntries(new FormData(event.target)));
      navigate('/login?registered=1', { replace: true });
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  return <section className="auth card"><p className="eyebrow">Student registration</p><h1>Create an account</h1>
    <p className="intro">Register to submit assignments and check your marks.</p>
    {!import.meta.env.VITE_API_URL && <p role="alert">The assignment server is not connected yet. Please check back shortly.</p>}
    <form onSubmit={register}><label>Name<input name="name" autoComplete="name" required /></label>
    <label>Email<input type="email" name="email" autoComplete="email" required /></label>
    <label>Password<input type="password" name="password" autoComplete="new-password" required /></label>
    {error && <p role="alert">{error}</p>}<button disabled={busy || !import.meta.env.VITE_API_URL}>{busy ? 'Creating…' : 'Create account'}</button></form>
    <p className="foot">Already registered? <Link to="/login">Sign in</Link></p></section>;
}
