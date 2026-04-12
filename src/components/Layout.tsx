import { NavLink, Outlet } from 'react-router-dom';
import { t } from '../i18n';

const links = [
  ['/', t('todayOnly')],
  ['/week', 'Weekly'],
  ['/dashboard', 'Dashboard'],
  ['/templates', 'Templates'],
  ['/history', 'History'],
  ['/settings', 'Settings']
] as const;

export const Layout = () => (
  <div className="app-shell">
    <header className="topbar">
      <h1>{t('appName')}</h1>
      <p>Simple family task flow for calmer days.</p>
    </header>

    <main>
      <Outlet />
    </main>

    <nav className="bottom-nav">
      {links.map(([path, label]) => (
        <NavLink key={path} to={path} className={({ isActive }) => (isActive ? 'active' : '')}>
          {label}
        </NavLink>
      ))}
    </nav>
  </div>
);
