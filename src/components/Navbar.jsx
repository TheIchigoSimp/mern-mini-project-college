import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutGrid, Compass, PlusSquare, Bell, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import UserAvatar from './UserAvatar';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const links = [
    { to: '/', icon: LayoutGrid, label: 'Feed' },
    { to: '/explore', icon: Compass, label: 'Explore' },
    { to: '/create', icon: PlusSquare, label: 'Create' },
    { to: '/notifications', icon: Bell, label: 'Alerts' },
    { to: `/profile/${user?.username}`, icon: User, label: 'Profile' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-[220px] bg-surface-container-low flex-col z-40">
        <div className="p-5 pb-3">
          <h1 className="font-display text-lg font-bold text-primary tracking-tight">CODECOLLAB</h1>
        </div>

        {/* User info */}
        <div className="px-5 py-3 flex items-center gap-3">
          <UserAvatar user={user} size="sm" />
          <div className="min-w-0">
            <p className="font-mono text-sm text-white truncate">{user?.username}</p>
            <p className="text-xs text-on-surface-variant truncate">{user?.role}</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-all duration-200 group
                ${isActive 
                  ? 'bg-surface-container-highest text-primary' 
                  : 'text-on-surface-variant hover:text-white hover:bg-surface-container'}`
              }
            >
              <Icon size={18} strokeWidth={1.5} />
              <span className="font-body">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* bottom actions */}
        <div className="px-3 pb-5 space-y-1">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-all
              ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-white'}`
            }
          >
            <Settings size={18} strokeWidth={1.5} />
            <span>Settings</span>
          </NavLink>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-error hover:bg-error/10 w-full transition-all"
          >
            <LogOut size={18} strokeWidth={1.5} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-low/90 backdrop-blur-xl z-50 border-t border-outline-variant/10">
        <div className="flex justify-around py-2 px-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={20} strokeWidth={1.5} />
              <span className="text-[10px]">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
