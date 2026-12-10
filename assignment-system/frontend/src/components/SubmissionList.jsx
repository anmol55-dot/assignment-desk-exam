export default function SubmissionList({ rows, loading, error, faculty, busy, onEdit, onDelete }) {
  return <section className="card"><h2>{faculty ? 'Student submissions' : 'My submissions'}</h2>
    {loading ? <p>Loading submissions…</p> : rows.length === 0 ? <p className="muted">
      {error ? 'Submissions could not be displayed.' : 'No submissions yet.'}</p> :
    <div className="table-wrap"><table><thead><tr>{faculty && <th>Student</th>}<th>Assignment</th><th>Subject</th><th>Status</th><th>Marks</th><th>Actions</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row._id}>{faculty && <td>{row.studentId?.name}</td>}
      <td><strong>{row.title}</strong><br/><a href={/^https?:\/\//i.test(row.fileUrl) ? row.fileUrl : undefined} target="_blank" rel="noopener noreferrer">Open file</a></td>
      <td>{row.subject}</td><td><span className="badge">{row.status}</span></td><td>{row.marks ?? '—'}</td>
      <td><div className="actions"><button className="secondary" disabled={busy} onClick={() => onEdit(row._id)}>{faculty ? 'Evaluate' : 'Edit'}</button>
      {!faculty && <button className="danger" disabled={busy} onClick={() => onDelete(row)}>Delete</button>}</div></td>
    </tr>)}</tbody></table></div>}
    </section>;
}
