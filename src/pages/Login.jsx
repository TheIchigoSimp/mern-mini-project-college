import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await register(username, email, password);
      } else {
        await login(email, password);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-primary tracking-tight">CODECOLLAB</h1>
          <p className="text-on-surface-variant text-sm mt-1 font-mono">
            {isRegister ? '// initialize new connection' : '// authenticate your session'}
          </p>
        </div>

        {/* Form card */}
        <div className="bg-surface-container-high rounded-md p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input-field"
                  placeholder="dev_alias"
                  required
                  minLength={3}
                />
              </div>
            )}

            <div>
              <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="you@codecollab.io"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pr-10"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-error text-xs font-mono bg-error/10 px-3 py-2 rounded-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-primary-on/30 border-t-primary-on rounded-full animate-spin" />
              ) : (
                <span className="font-mono">{isRegister ? 'Register' : 'Login'}</span>
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => { setIsRegister(!isRegister); setError(''); }}
              className="text-xs text-on-surface-variant hover:text-secondary transition-colors font-mono"
            >
              {isRegister ? '← Already have an account? Login' : 'New here? Create account →'}
            </button>
          </div>
        </div>

        {/* Demo credentials */}
        <div className="mt-4 bg-surface-container rounded-md p-3 text-center">
          <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider mb-1">Demo Credentials</p>
          <p className="text-xs font-mono text-secondary">dev@codecollab.io / password123</p>
        </div>
      </motion.div>
    </div>
  );
}
