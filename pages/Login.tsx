
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Select } from '../components/UI';
import { motion } from 'framer-motion';
import { Role } from '../types';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('Student');
  const { login, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Session logic: If user is already logged in, skip login and go to dashboard
  useEffect(() => {
    if (isAuthenticated && user) {
      const path = user.role === 'Admin' ? '/admin' : 
                   user.role === 'Warden' ? '/warden' : 
                   user.role === 'Maintenance' ? '/maintenance' : '/student';
      navigate(path, { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, role);
    // Navigation is handled by useEffect above after state update
  };

  const handleDemoLogin = (demoRole: Role) => {
    let demoEmail = '';
    switch(demoRole) {
      case 'Student': demoEmail = 'student@demo.com'; break;
      case 'Warden': demoEmail = 'warden@demo.com'; break;
      case 'Maintenance': demoEmail = 'staff@demo.com'; break;
      case 'Admin': demoEmail = 'admin@demo.com'; break;
    }
    setEmail(demoEmail);
    setRole(demoRole);
    login(demoEmail, demoRole);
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
              <span className="text-3xl font-black text-bgMain">H</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">HCMS Platform</h1>
            <p className="text-secondary text-lg">Digital grievance redressal platform for smart student housing.</p>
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
            <h2 className="text-3xl font-bold mb-2">Sign In</h2>
            <p className="text-secondary text-sm">Select your role and enter credentials to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <Select 
              label="Login as Role" 
              value={role} 
              onChange={(e) => setRole(e.target.value as Role)}
            >
              <option value="Student">Student</option>
              <option value="Warden">Warden</option>
              <option value="Maintenance">Maintenance Staff</option>
              <option value="Admin">System Admin</option>
            </Select>

            <Input 
              label="Email Address" 
              type="email" 
              placeholder="name@university.edu"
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
            <Button fullWidth type="submit" className="py-3 shadow-gold font-bold">Sign In to Platform</Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-secondary">New student? </span>
            <Link to="/register" className="text-primaryAccent hover:underline font-semibold">Create an account</Link>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5">
            <p className="text-tertiary text-[10px] mb-4 uppercase tracking-[0.2em] font-black">Quick Demo Access</p>
            <div className="grid grid-cols-2 gap-3">
              {(['Student', 'Warden', 'Maintenance', 'Admin'] as Role[]).map((r) => (
                <button 
                  key={r}
                  onClick={() => handleDemoLogin(r)}
                  className="px-3 py-3 rounded-xl bg-white/5 border border-white/5 text-xs hover:border-primaryAccent/50 transition-all text-left group"
                >
                  <div className="text-[10px] text-tertiary mb-1 uppercase font-bold group-hover:text-primaryAccent">{r}</div>
                  <div className="font-medium text-secondary truncate">{r.toLowerCase()}@demo.com</div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
