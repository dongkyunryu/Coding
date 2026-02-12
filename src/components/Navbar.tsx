import { NavLink } from 'react-router-dom';

const links = [
  ['/', 'Dashboard'],
  ['/scanner', 'Scanner'],
  ['/strategy', 'Strategy Builder'],
  ['/trade', 'Trade Control'],
  ['/logs', 'Logs'],
  ['/settings', 'Settings'],
];

export const Navbar = () => (
  <nav className="border-b bg-slate-900 px-4 py-3 text-sm text-white">
    <div className="mx-auto flex max-w-7xl flex-wrap gap-4">
      {links.map(([to, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'text-cyan-300' : 'text-slate-200')}>
          {label}
        </NavLink>
      ))}
    </div>
  </nav>
);
