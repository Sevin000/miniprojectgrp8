import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Input } from '../components/UI';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, User, Hammer, Settings } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, user, isAuthenticated, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Set initial login role based on query param
  const queryRole = new URLSearchParams(location.search).get('role') || 'Student';
  const [activeRole, setActiveRole] = useState(queryRole);

  // Pre-fill credentials for demo
  const prefill = (role: string) => {
    setActiveRole(role);
    if (role === 'Admin') { setEmail('admin@university.edu'); setPassword('123456'); }
    else if (role === 'Warden') { setEmail('warden@university.edu'); setPassword('123456'); }
    else if (role === 'Maintenance') { setEmail('staff@university.edu'); setPassword('123456'); }
    else { setEmail('student@university.edu'); setPassword('123456'); }
  };

  useEffect(() => {
    // Only pre-fill if on initial load and query param matches
    if (queryRole) prefill(queryRole);
  }, [queryRole]);

  // Session logic: If user is already logged in, skip login and go to dashboard
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'Warden') {
        navigate('/warden', { replace: true });
      } else {
        // Log out or redirect to some error page if not a warden
        navigate('/login', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-bgMain">
      {/* Left Side */}
      <div className="hidden md:flex flex-1 relative items-center justify-center overflow-hidden bg-elevated">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1200"
            className="w-full h-full object-cover opacity-20"
            alt="Hostel"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-bgMain via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 p-12 max-w-lg text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-primaryAccent flex items-center justify-center mb-6">
              <span className="text-3xl font-black text-bgMain">W</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Warden Portal</h1>
            <p className="text-secondary text-lg">Official management interface for hostel operations.</p>
          </motion.div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-6 bg-surface md:bg-transparent">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 text-center md:text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-primaryAccent/10 text-primaryAccent">
<<<<<<< HEAD
                <Shield size={24} />
              </div>
              <h2 className="text-3xl font-bold">Warden Login</h2>
            </div>
            <p className="text-secondary text-sm">Secure access to the HCMS infrastructure.</p>
=======
                {activeRole === 'Admin' ? <Settings size={24} /> : activeRole === 'Warden' ? <Shield size={24} /> : activeRole === 'Maintenance' ? <Hammer size={24} /> : <User size={24} />}
              </div>
              <h2 className="text-3xl font-bold">{activeRole} Login</h2>
            </div>
            <p className="text-secondary text-sm">Secure access to the HCMS infrastructure.</p>
          </div>

          {/* Role Switcher */}
          <div className="flex bg-elevated/50 p-1 rounded-xl border border-white/5 mb-8">
            {['Student', 'Warden', 'Admin', 'Maintenance'].map((r) => (
              <button
                key={r}
                onClick={() => prefill(r)}
                className={`flex-1 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${activeRole === r ? 'bg-primaryAccent text-bgMain' : 'text-tertiary hover:text-white'}`}
              >
                {r}
              </button>
            ))}
>>>>>>> origin/main
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              label="Email Address"
              type="email"
              placeholder="warden@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button fullWidth type="submit" className="py-3 shadow-gold font-bold" disabled={isSubmitting}>
              {isSubmitting ? 'Signing In...' : 'Sign In to Portal'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-secondary">Don't have an account? </span>
            <Link to="/register" className="text-primaryAccent hover:underline font-semibold">Create account</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
