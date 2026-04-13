import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = login(email.trim(), password);
    if (ok) {
      navigate('/', { replace: true });
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <section className="login-page">
      <div className="panel narrow login-panel">
        <h2>Aupair Daily</h2>
        <p className="muted">Family task management for calmer days.</p>

        <form className="stack" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="family@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="error-msg">{error}</p>}
          <button type="submit">Sign in</button>
        </form>

        <div className="demo-hint">
          <p><strong>Demo accounts:</strong></p>
          <p>Family admin: <code>family@example.com</code> / <code>admin123</code></p>
          <p>Au pair: <code>aupair@example.com</code> / <code>aupair123</code></p>
        </div>
      </div>
    </section>
  );
};
