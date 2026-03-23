import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI';
import { User, Mail, Shield, Home, Building, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const normalizeBlock = (block: string | undefined): string => {
  if (!block) return 'Not Assigned';
  if (['A', 'B', 'C', 'D'].includes(block)) return `${block}-Block`;
  return block;
};

export const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Student': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Warden': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Maintenance': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'Admin': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Profile</h1>
            <p className="text-secondary text-sm">Manage your account details and preferences</p>
          </div>
          <Button onClick={handleLogout} className="bg-white/5 hover:bg-red-500/10 text-secondary hover:text-red-400 shadow-none border border-white/10 hover:border-red-500/20">
            <LogOut size={16} className="mr-2" />
            Logout
          </Button>
        </div>

        <Card className="p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primaryAccent to-purple-600 flex items-center justify-center text-4xl font-bold shadow-lg shadow-primaryAccent/20">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold">{user?.name}</h2>
                <span className={`px-3 py-1 text-xs uppercase tracking-widest font-bold border rounded-full ${getRoleBadgeColor(user?.role || '')}`}>
                  {user?.role}
                </span>
              </div>
              <p className="text-secondary flex items-center gap-2">
                <Mail size={14} /> {user?.email}
              </p>
            </div>
          </div>
        </Card>

        {user?.role === 'Student' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primaryAccent">
                  <Building size={20} />
                </div>
                <div>
                  <h3 className="font-bold">Accommodation Details</h3>
                  <p className="text-xs text-tertiary uppercase tracking-widest">Hostel Information</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02]">
                  <span className="text-sm text-secondary flex items-center gap-2">
                    <Building size={14} className="text-tertiary" /> Block
                  </span>
                  <span className="font-bold">{normalizeBlock(user?.studentDetails?.block || user?.block)}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02]">
                  <span className="text-sm text-secondary flex items-center gap-2">
                    <Home size={14} className="text-tertiary" /> Room Number
                  </span>
                  <span className="font-bold font-mono">{user?.studentDetails?.room || user?.room || 'Not Assigned'}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-green-400">
                  <Shield size={20} />
                </div>
                <div>
                  <h3 className="font-bold">Academic Details</h3>
                  <p className="text-xs text-tertiary uppercase tracking-widest">Student Information</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02]">
                  <span className="text-sm text-secondary flex items-center gap-2">
                    <User size={14} className="text-tertiary" /> Register Number
                  </span>
                  <span className="font-bold font-mono">{user?.studentDetails?.registerNumber || user?.registerNumber || 'Not Assigned'}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02]">
                  <span className="text-sm text-secondary flex items-center gap-2">
                    <Shield size={14} className="text-tertiary" /> Account Status
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-green-400 bg-green-400/10 px-2 py-1 rounded">Active</span>
                </div>
              </div>
            </Card>
          </div>
        )}
      </motion.div>
    </div>
  );
};
