import { useCallback, useState } from 'react';
import AuthScreen from './components/AuthScreen.jsx';
import Dashboard from './components/Dashboard.jsx';
import Toast from './components/Toast.jsx';

function readStoredSession() {
  try {
    const stored = JSON.parse(localStorage.getItem('taskflow.session') || 'null');
    return stored?.token && stored?.user ? stored : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [session, setSession] = useState(readStoredSession);
  const [notice, setNotice] = useState(null);

  function handleLogin(nextSession) {
    localStorage.setItem('taskflow.session', JSON.stringify(nextSession));
    setSession(nextSession);
  }

  const handleLogout = useCallback((message = 'Sessão encerrada com segurança.') => {
    localStorage.removeItem('taskflow.session');
    setSession(null);
    setNotice({ type: 'info', text: message });
  }, []);
  const handleSessionExpired = useCallback(
    () => handleLogout('Sua sessão expirou. Entre novamente para continuar.'),
    [handleLogout],
  );

  return (
    <>
      {session ? (
        <Dashboard session={session} onLogout={() => handleLogout()} onSessionExpired={handleSessionExpired} onMessage={setNotice} />
      ) : (
        <AuthScreen onLogin={handleLogin} onMessage={setNotice} />
      )}
      <Toast message={notice} onDismiss={() => setNotice(null)} />
    </>
  );
}
