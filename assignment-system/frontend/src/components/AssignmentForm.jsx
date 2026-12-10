export default function AssignmentForm({ assignment, onSave, onCancel, busy }) {
  function submit(event) {
    event.preventDefault();
    onSave(Object.fromEntries(new FormData(event.target)), event.target);
  }
  return <section className="card"><h2>{assignment ? 'Edit assignment' : 'Submit an assignment'}</h2>
    <form onSubmit={submit} key={assignment?._id || 'new'}><fieldset disabled={busy}><div className="pair">
      <label>Assignment title<input name="title" defaultValue={assignment?.title} required /></label>
      <label>Subject<input name="subject" defaultValue={assignment?.subject} required /></label></div>
      <label>File URL<input name="fileUrl" type="url" placeholder="https://…" defaultValue={assignment?.fileUrl} required /></label>
      <small>Use a link your faculty can open.</small>
      {assignment?.status === 'Evaluated' && <small>Saving will reset the status to Pending and clear the previous marks.</small>}
      <div className="actions"><button disabled={busy}>{busy ? 'Please wait…' : assignment ? 'Save changes' : 'Submit assignment'}</button>
      {assignment && <button type="button" className="secondary" onClick={onCancel} disabled={busy}>Cancel</button>}</div></fieldset>
    </form></section>;
}
