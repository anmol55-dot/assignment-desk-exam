import { useState } from 'react';
import { api, errorMessage } from '../services/api';
import useSubmissions from '../services/useSubmissions';
import EvaluationForm from '../components/EvaluationForm';
import SubmissionList from '../components/SubmissionList';

export default function FacultyDashboard() {
  const { rows, setRows, loading, error, setError } = useSubmissions();
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function select(id) {
    setBusy(true); setError(''); setMessage('');
    try { setSelected((await api.get('/submissions/' + id)).data); window.scrollTo(0, 0); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  async function save(fields) {
    setBusy(true); setError(''); setMessage('');
    try {
      const { data } = await api.patch('/submissions/' + selected._id + '/status', fields);
      setRows(old => old.map(row => row._id === data._id ? { ...data, studentId: row.studentId } : row));
      setSelected(null); setMessage('Evaluation saved.');
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  return <><p className="eyebrow">Faculty dashboard</p><h1>Assignment review</h1>
    <p className="intro">Open student work, update its status and record marks.</p>
    {error && <p role="alert">{error}</p>}{message && <p role="status">{message}</p>}
    {selected && <EvaluationForm assignment={selected} busy={busy} onSave={save} onCancel={() => setSelected(null)} />}
    <SubmissionList faculty rows={rows} loading={loading} error={error} busy={busy} onEdit={select} /></>;
}
