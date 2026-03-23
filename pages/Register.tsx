
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Select } from '../components/UI';
import { motion } from 'framer-motion';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, error } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const role = 'Student';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    registerNumber: '',
    block: '',
    room: '',
    skill: '',
    phone: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Format data for backend
    let payload: any = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: role,
    };

    if (role === 'Student') {
      payload.studentDetails = {
        registerNumber: formData.registerNumber,
        block: formData.block,
        room: formData.room
      };
    }

    try {
      await register(payload);
      navigate('/student', { replace: true });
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
        className="w-full max-w-2xl bg-surface border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="p-8 md:p-12">
          <div className="mb-10 text-center">
            <div className="w-12 h-12 rounded-xl bg-primaryAccent flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-black text-bgMain">H</span>
            </div>
            <h2 className="text-3xl font-bold mb-2">Create Account</h2>
            <p className="text-secondary">Join the HCMS platform to manage hostel services.</p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Role selection removed - only Student registration allowed */}

            <Input
              label="Full Name"
              placeholder="John Doe"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="name@university.edu"
              required
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />

            {role === 'Student' && (
              <>
                <Input
                  label="Register Number"
                  placeholder="RA21..."
                  required
                  value={formData.registerNumber}
                  onChange={e => setFormData({ ...formData, registerNumber: e.target.value })}
                />
                <Select
                  label="Hostel Block"
                  required
                  value={formData.block}
                  onChange={e => setFormData({ ...formData, block: e.target.value })}
                >
                  <option value="">Select Block</option>
                  <option value="A-Block">A-Block</option>
                  <option value="B-Block">B-Block</option>
                  <option value="C-Block">C-Block</option>
                  <option value="D-Block">D-Block</option>
                </Select>
                <div className="md:col-span-2">
                  <Input
                    label="Room Number"
                    placeholder="302"
                    required
                    value={formData.room}
                    onChange={e => setFormData({ ...formData, room: e.target.value })}
                  />
                </div>
              </>
            )}

            {/* Maintenance details removed */}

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
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </Button>
            </div>
          </form>

          <div className="mt-8 text-center text-secondary text-sm">
            Already have an account? <Link to="/login" className="text-primaryAccent hover:underline font-semibold">Sign In</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
