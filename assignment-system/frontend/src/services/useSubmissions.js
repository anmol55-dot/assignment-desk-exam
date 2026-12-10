import { useEffect, useState } from 'react';
import { api, errorMessage } from './api';

export default function useSubmissions() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    api.get('/submissions').then(({ data }) => { if (active) setRows(data); })
      .catch(err => { if (active) setError(errorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { rows, setRows, loading, error, setError };
}
