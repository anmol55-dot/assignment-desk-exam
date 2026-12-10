import { useState } from 'react';
import { api, errorMessage } from '../services/api';
import useSubmissions from '../services/useSubmissions';
import AssignmentForm from '../components/AssignmentForm';
import SubmissionList from '../components/SubmissionList';

export default function StudentDashboard() {
  const { rows, setRows, loading, error, setError } = useSubmissions();
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  function begin() { setBusy(true); setError(''); setMessage(''); }
  async function save(fields, form) {
    begin();
    try {
      if (editing) {
        const { data } = await api.put('/submissions/' + editing._id, fields);
        setRows(old => old.map(row => row._id === data._id ? data : row));
        setEditing(null); setMessage('Assignment updated.');
      } else {
        const { data } = await api.post('/submissions', fields);
        setRows(old => [data, ...old]); form.reset(); setMessage('Assignment submitted.');
      }
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  async function edit(id) {
    begin();
    try { setEditing((await api.get('/submissions/' + id)).data); window.scrollTo(0, 0); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  async function remove(row) {
    if (!window.confirm('Delete "' + row.title + '"?')) return;
    begin();
    try {
      await api.delete('/submissions/' + row._id);
      setRows(old => old.filter(item => item._id !== row._id));
      if (editing?._id === row._id) setEditing(null);
      setMessage('Assignment deleted.');
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  return <><p className="eyebrow">Student dashboard</p><h1>Assignments</h1><p className="intro">Submit your work and check its evaluation.</p>
    {error && <p role="alert">{error}</p>}{message && <p role="status">{message}</p>}
    <AssignmentForm assignment={editing} busy={busy || loading} onSave={save} onCancel={() => setEditing(null)} />
    <SubmissionList rows={rows} loading={loading} error={error} busy={busy} onEdit={edit} onDelete={remove} /></>;
}
