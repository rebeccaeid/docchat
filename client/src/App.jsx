import { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Uploader from './components/Uploader';
import Chat from './components/Chat';

function App() {
  const [user, setUser] = useState(null);
  const [documentId, setDocumentId] = useState(null);
  const [documentTitle, setDocumentTitle] = useState(''); 
  const [registrationOpen, setRegistrationOpen] = useState(true);

  useEffect(() => {
    fetch('/api/me', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => { setUser(data.user); setRegistrationOpen(data.registrationOpen); });
  }, []);

  useEffect(() => {
    if (!user) return;
    fetch('/api/documents', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => {
        if (data.documents.length) {
          setDocumentId(data.documents[0].id);
          setDocumentTitle(data.documents[0].title);
        }
      });
  }, [user]);

  async function logout() {
    await fetch('/api/logout', { method: 'POST', credentials: 'include' });
    setUser(null);
  }

  if (user) {
    return (
      <main>
        <p>Hi, {user.name}! <button onClick={logout}>Log out</button></p>
        <Uploader onUploaded={setDocumentId} currentTitle={documentTitle} />
        <Chat documentId={documentId} />
      </main>
    );
  }

  return (
    <main>
      <h2>Create an account</h2>
      <RegisterForm onLoggedIn={setUser} disabled={!registrationOpen} />
      <h2>Or log in</h2>
      <LoginForm onLoggedIn={setUser} />
    </main>
  );
}

export default App;