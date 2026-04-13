import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';
import { t } from '../i18n';

interface NavItem {
  path: string;
  label: string;
  adminOnly: boolean;
}

const ALL_LINKS: NavItem[] = [
  { path: '/', label: t('todayOnly'), adminOnly: false },
  { path: '/week', label: 'Weekly', adminOnly: false },
  { path: '/dashboard', label: 'Dashboard', adminOnly: true },
  { path: '/admin/tasks', label: 'Admin Tasks', adminOnly: true },
  { path: '/templates', label: 'Templates', adminOnly: true },
  { path: '/history', label: 'History', adminOnly: false },
  { path: '/settings', label: 'Settings', adminOnly: false }
];

export const Layout = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const links = ALL_LINKS.filter((l) => !l.adminOnly || currentUser?.role === 'admin');

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <h1>{t('appName')}</h1>
          {currentUser && (
            <p className="muted">
              {currentUser.fullName} &middot;{' '}
              <span className="role-badge">{currentUser.role}</span>
            </p>
          )}
        </div>
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main>
        <Outlet />
      </main>

      <nav className="bottom-nav">
        {links.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
