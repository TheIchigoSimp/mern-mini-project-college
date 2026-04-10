import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Bell, GitBranch, Palette, LogOut, Eye, EyeOff, Check, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import UserAvatar from '../components/UserAvatar';
import api from '../lib/api';

export default function Settings() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState('account');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // form state
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [role, setRole] = useState(user?.role || '');
  const [githubUrl, setGithubUrl] = useState(user?.githubUrl || '');

  // notification prefs (frontend only for now)
  const [notifPrefs, setNotifPrefs] = useState({
    prComments: true,
    deploySuccess: true,
    directMessages: false,
  });

  // 2FA state (ui only)
  const [twoFAEnabled, setTwoFAEnabled] = useState(true);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const { data } = await api.patch('/auth/me', {
        displayName,
        bio,
        role,
        githubUrl,
      });
      updateUser(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sections = [
    { id: 'account', label: 'Account Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'portfolio', label: 'Portfolio Sync', icon: GitBranch },
    { id: 'theme', label: 'Theme Customization', icon: Palette },
  ];

  return (
    <div className="max-w-2xl mx-auto pb-20 md:pb-6">
      {/* Header */}
      <div className="mb-2">
        <h1 className="font-display text-xl font-bold text-white">Settings</h1>
        <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">NODE_ENV: production</p>
      </div>

      {/* Section navigation */}
      <div className="flex flex-wrap gap-2 my-5">
        {sections.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveSection(id)}
            className={`flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-sm transition-all ${
              activeSection === id
                ? 'bg-surface-container-highest text-primary'
                : 'bg-surface-container text-on-surface-variant hover:text-white'
            }`}
          >
            <Icon size={14} strokeWidth={1.5} />
            {label}
          </button>
        ))}
      </div>

      {/* User info card */}
      <div className="flex items-center gap-3 mb-6 bg-surface-container-high rounded-md p-3">
        <UserAvatar user={user} size="md" />
        <div>
          <p className="font-mono text-sm text-white">{user?.username}</p>
          <p className="text-xs text-on-surface-variant">{user?.role}</p>
        </div>
      </div>

      {/* Account Security */}
      {activeSection === 'account' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div>
            <h2 className="font-display text-base font-semibold text-white mb-4">Account Security</h2>

            {/* Edit profile fields */}
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Display Name</label>
                <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Bio</label>
                <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="input-field min-h-[80px] resize-y" rows={3} />
              </div>
              <div>
                <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Role</label>
                <input value={role} onChange={(e) => setRole(e.target.value)} className="input-field" placeholder="Fullstack Student" />
              </div>
            </div>

            <button onClick={handleSaveProfile} disabled={saving} className="btn-primary mt-4 font-mono text-xs flex items-center gap-2">
              {saved ? <><Check size={14} /> Saved!</> : saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>

          {/* Change Password */}
          <div className="bg-surface-container rounded-md p-4">
            <h3 className="font-display text-sm font-semibold text-white mb-1">Change Password</h3>
            <p className="text-xs text-on-surface-variant mb-3">Update your security credentials regularly.</p>
            <div className="space-y-2">
              <input type="password" placeholder="Current password" className="input-field" />
              <input type="password" placeholder="New password" className="input-field" />
            </div>
            <button className="btn-ghost mt-3 font-mono text-xs">Update Password</button>
          </div>

          {/* 2FA */}
          <div className="bg-surface-container rounded-md p-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Two-Factor Authentication</h3>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Status: <span className={twoFAEnabled ? 'text-primary' : 'text-error'}>{twoFAEnabled ? 'Active' : 'Disabled'}</span>
              </p>
            </div>
            <button
              onClick={() => setTwoFAEnabled(!twoFAEnabled)}
              className={`w-11 h-6 rounded-full transition-colors relative ${twoFAEnabled ? 'bg-primary' : 'bg-outline-variant'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${twoFAEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </motion.div>
      )}

      {/* Notifications */}
      {activeSection === 'notifications' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
          <h2 className="font-display text-base font-semibold text-white mb-4">Notification Preferences</h2>
          {[
            { key: 'prComments', label: 'Pull Request Comments', desc: 'Notify when someone reviews your code.' },
            { key: 'deploySuccess', label: 'Deployment Success', desc: 'Trigger alerts for CI/CD pipeline completion.' },
            { key: 'directMessages', label: 'Direct Messages', desc: 'Urgent collaboration pings.' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="bg-surface-container rounded-md p-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">{label}</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">{desc}</p>
              </div>
              <button
                onClick={() => setNotifPrefs(prev => ({ ...prev, [key]: !prev[key] }))}
                className={`w-11 h-6 rounded-full transition-colors relative ${notifPrefs[key] ? 'bg-primary' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${notifPrefs[key] ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          ))}
        </motion.div>
      )}

      {/* Portfolio Sync */}
      {activeSection === 'portfolio' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <h2 className="font-display text-base font-semibold text-white mb-4">Portfolio Sync</h2>

          <div className="bg-surface-container rounded-md p-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <GitBranch size={16} className="text-primary" /> GitHub Enterprise
            </h3>
            <p className="text-xs text-on-surface-variant mt-1 mb-3">
              Automatically mirror repositories and contribution heatmaps to your CodeCollab profile.
            </p>
            <div>
              <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">GitHub URL</label>
              <input value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} className="input-field" placeholder="https://github.com/username" />
            </div>
            <button onClick={handleSaveProfile} className="btn-primary mt-3 font-mono text-xs">Connect</button>
          </div>

          <div className="bg-surface-container rounded-md p-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <GitBranch size={16} className="text-secondary" /> GitLab Self-Host
            </h3>
            <p className="text-xs text-on-surface-variant mt-1 mb-3">
              Connect private GitLab instances via Personal Access Token (PAT).
            </p>
            <input className="input-field" placeholder="Personal Access Token" type="password" />
            <button className="btn-ghost mt-3 font-mono text-xs">Authenticate</button>
          </div>
        </motion.div>
      )}

      {/* Theme */}
      {activeSection === 'theme' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <h2 className="font-display text-base font-semibold text-white mb-4">Theme Customization</h2>

          <div className="bg-surface-container rounded-md p-4">
            <p className="text-sm text-on-surface-variant">
              Theme customization is currently in development. The Kinetic Schematic dark mode is the default experience.
            </p>
            <div className="mt-4 flex gap-3">
              <div className="w-12 h-12 rounded-sm bg-bg border-2 border-primary flex items-center justify-center">
                <Check size={16} className="text-primary" />
              </div>
              <div className="w-12 h-12 rounded-sm bg-[#1a1a2e] border-2 border-outline-variant/20" />
              <div className="w-12 h-12 rounded-sm bg-[#0f1419] border-2 border-outline-variant/20" />
            </div>
          </div>
        </motion.div>
      )}

      {/* Logout */}
      <div className="mt-8">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-error text-sm hover:bg-error/10 px-4 py-2.5 rounded-sm transition-colors font-mono w-full"
        >
          <LogOut size={16} strokeWidth={1.5} />
          Logout
        </button>
      </div>
    </div>
  );
}
