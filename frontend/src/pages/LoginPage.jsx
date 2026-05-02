import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

export default function LoginPage({ onLogin }) {
  const [role, setRole] = useState(null);
  const [selectedId, setSelectedId] = useState('');
  const [developers, setDevelopers] = useState([]);
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    Promise.all([axios.get('/api/developers'), axios.get('/api/managers')])
      .then(([developersResponse, managersResponse]) => {
        if (!ignore) {
          setDevelopers(developersResponse.data);
          setManagers(managersResponse.data);
        }
      })
      .catch(() => {
        if (!ignore) setError('Unable to load people. Check that the backend is running.');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const options = useMemo(() => {
    if (role === 'ic') {
      return developers.map((developer) => ({
        id: developer.developer_id,
        name: developer.developer_name,
        teamName: developer.team_name,
        meta: `${developer.team_name} · ${developer.level}`
      }));
    }

    if (role === 'manager') {
      return managers.map((manager) => ({
        id: manager.manager_id,
        name: manager.manager_name,
        teamName: manager.team_name,
        meta: manager.team_name
      }));
    }

    return [];
  }, [developers, managers, role]);

  function selectRole(nextRole) {
    setRole(nextRole);
    setSelectedId('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const person = options.find((option) => option.id === selectedId);
    if (!role || !person) return;

    onLogin({
      role,
      userId: person.id,
      userName: person.name,
      teamName: person.teamName
    });
  }

  return (
    <main className="login-page">
      <div className="dot-grid" />
      <section className="login-card" aria-label="Login">
        <div className="login-brand">
          <p className="wordmark large">DevPulse</p>
          <p>Your metrics. Your story. Your next step.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="role-toggle" aria-label="Choose role">
            <button
              type="button"
              className={role === 'ic' ? 'active' : ''}
              onClick={() => selectRole('ic')}
            >
              I'm a Developer
            </button>
            <button
              type="button"
              className={role === 'manager' ? 'active' : ''}
              onClick={() => selectRole('manager')}
            >
              I'm a Manager
            </button>
          </div>

          {role && (
            <label className="field">
              <span>Who are you?</span>
              <select
                value={selectedId}
                onChange={(event) => setSelectedId(event.target.value)}
                disabled={loading}
              >
                <option value="">{loading ? 'Loading...' : 'Select a person'}</option>
                {options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name} - {option.meta}
                  </option>
                ))}
              </select>
            </label>
          )}

          {error && <p className="error-message">{error}</p>}

          <button className="primary-button" type="submit" disabled={!role || !selectedId}>
            Enter DevPulse
          </button>
        </form>
      </section>
    </main>
  );
}
