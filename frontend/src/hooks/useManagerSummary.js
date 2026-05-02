import { useEffect, useState } from 'react';
import axios from 'axios';

export function useManagerSummary(managerId, month) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!managerId || !month) return;

    let ignore = false;
    setLoading(true);
    setError('');

    axios
      .get(`/api/manager/${managerId}/${month}`)
      .then((response) => {
        if (!ignore) setData(response.data);
      })
      .catch((requestError) => {
        if (!ignore) {
          setData(null);
          setError(
            requestError.response?.status === 404
              ? 'No data for this period'
              : 'Unable to load team metrics'
          );
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [managerId, month]);

  return { data, loading, error };
}
