
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Select } from '../components/UI';
import { motion } from 'framer-motion';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, error } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

<<<<<<< HEAD
    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: 'Warden',
=======
    // Format data for backend
    let payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: 'Admin',
>>>>>>> origin/main
    };

    try {
      await register(payload);
<<<<<<< HEAD
      navigate('/warden', { replace: true });
=======
      navigate('/admin', { replace: true });
>>>>>>> origin/main
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bgMain p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-surface border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="p-8 md:p-12">
          <div className="mb-10 text-center">
            <div className="w-12 h-12 rounded-xl bg-primaryAccent flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-black text-bgMain">W</span>
            </div>
<<<<<<< HEAD
            <h2 className="text-3xl font-bold mb-2">Warden Registration</h2>
            <p className="text-secondary">Register to manage hostel complaints.</p>
=======
            <h2 className="text-3xl font-bold mb-2">Create Admin Account</h2>
            <p className="text-secondary">Join the HCMS platform to manage hostel services.</p>
>>>>>>> origin/main
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm text-center">
              {error}
            </div>
          )}

<<<<<<< HEAD
          <form onSubmit={handleSubmit} className="space-y-6">
=======
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
>>>>>>> origin/main
            <Input
              label="Full Name"
              placeholder="Warden Name"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />

            <Input
              label="Email Address"
              type="email"
<<<<<<< HEAD
              placeholder="warden@university.edu"
=======
              placeholder="admin@university.edu"
>>>>>>> origin/main
              required
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />

<<<<<<< HEAD
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              required
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
            />

            <Button fullWidth type="submit" className="py-4 shadow-gold mt-4" disabled={isSubmitting}>
              {isSubmitting ? 'Registering...' : 'Register'}
            </Button>
=======
            <div className="md:col-span-2">
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                required
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <div className="md:col-span-2 mt-4">
              <Button fullWidth type="submit" className="py-4 shadow-gold" disabled={isSubmitting}>
                {isSubmitting ? 'Creating Account...' : 'Create Admin Account'}
              </Button>
            </div>
>>>>>>> origin/main
          </form>

          <div className="mt-8 text-center text-secondary text-sm">
            Already have an account? <Link to="/login" className="text-primaryAccent hover:underline font-semibold">Sign In</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

