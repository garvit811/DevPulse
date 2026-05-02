import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import ICView from './pages/ICView.jsx';
import ManagerView from './pages/ManagerView.jsx';

const AUTH_STORAGE_KEY = 'devpulse-auth';

function getStoredAuth() {
  try {
    const savedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    return savedAuth ? JSON.parse(savedAuth) : null;
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

function ProtectedRoute({ auth, role, children }) {
  if (!auth || auth.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default function App() {
  const [auth, setAuth] = useState(getStoredAuth);
  const navigate = useNavigate();

  const actions = useMemo(
    () => ({
      login(nextAuth) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth));
        setAuth(nextAuth);
        navigate(nextAuth.role === 'ic' ? '/ic' : '/manager');
      },
      logout() {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        setAuth(null);
        navigate('/');
      }
    }),
    [navigate]
  );

  return (
    <Routes>
      <Route path="/" element={<LoginPage onLogin={actions.login} />} />
      <Route
        path="/ic"
        element={
          <ProtectedRoute auth={auth} role="ic">
            <ICView auth={auth} onLogout={actions.logout} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manager"
        element={
          <ProtectedRoute auth={auth} role="manager">
            <ManagerView auth={auth} onLogout={actions.logout} />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
