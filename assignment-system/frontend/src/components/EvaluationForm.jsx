export default function EvaluationForm({ assignment, onSave, onCancel, busy }) {
  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.target);
    const marks = fields.get('marks');
    onSave({ status: fields.get('status'), marks: marks === '' ? null : Number(marks) });
  }
  return <section className="card"><p className="eyebrow">Evaluation</p><h2>{assignment.title}</h2>
    <p className="muted">{assignment.studentId?.name} · {assignment.subject}</p>
    <form onSubmit={submit} key={assignment._id}><div className="pair"><label>Status<select aria-label="Status" name="status" defaultValue={assignment.status}>
      {['Pending', 'Under Review', 'Evaluated'].map(status => <option key={status}>{status}</option>)}
    </select></label><label>Marks (optional)<input type="number" min="0" max="100" step="any" name="marks" defaultValue={assignment.marks ?? ''} /></label></div>
    <div className="actions"><button disabled={busy}>{busy ? 'Saving…' : 'Save evaluation'}</button>
    <button type="button" className="secondary" disabled={busy} onClick={onCancel}>Cancel</button></div></form></section>;
}
