import { useEffect, useState } from 'react';
import axios from 'axios';

export function useMetrics(developerId, month) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!developerId || !month) return;

    let ignore = false;
    setLoading(true);
    setError('');

    axios
      .get(`/api/metrics/${developerId}/${month}`)
      .then((response) => {
        if (!ignore) setData(response.data);
      })
      .catch((requestError) => {
        if (!ignore) {
          setData(null);
          setError(
            requestError.response?.status === 404
              ? 'No data for this period'
              : 'Unable to load metrics'
          );
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [developerId, month]);

  return { data, loading, error };
}
