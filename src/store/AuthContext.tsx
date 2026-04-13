import { createContext, ReactNode, useContext, useState } from 'react';
import { users } from '../data/demoData';
import { User } from '../types';

// ─── Demo credential registry ─────────────────────────────────────────────────

const DEMO_CREDENTIALS = [
  { email: 'family@example.com', password: 'admin123', userId: 'u-admin-1' },
  { email: 'aupair@example.com', password: 'aupair123', userId: 'u-aupair-1' }
];

const SESSION_KEY = 'aupair_session';

// ─── State ────────────────────────────────────────────────────────────────────

interface AuthState {
  currentUser: User | null;
}

function initAuth(): AuthState {
  const stored = localStorage.getItem(SESSION_KEY);
  if (stored) {
    const user = users.find((u) => u.id === stored) ?? null;
    return { currentUser: user };
  }
  return { currentUser: null };
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface AuthContextValue {
  currentUser: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(initAuth);

  const login = (email: string, password: string): boolean => {
    const cred = DEMO_CREDENTIALS.find(
      (c) => c.email === email && c.password === password
    );
    if (!cred) return false;

    const user = users.find((u) => u.id === cred.userId) ?? null;
    if (!user) return false;

    localStorage.setItem(SESSION_KEY, cred.userId);
    setState({ currentUser: user });
    return true;
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setState({ currentUser: null });
  };

  return (
    <AuthContext.Provider value={{ currentUser: state.currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
