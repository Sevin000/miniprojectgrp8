import React, { useState, useEffect } from 'react';
import api from '../src/api/axios';
import { Card, Button, Modal, Input, Select, StatusBadge, PriorityBadge } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { TrendingUp, Users, Activity, CheckCircle, MoreVertical, Download, LayoutDashboard, UserCog, ClipboardList, Hammer, X, Send, AlertTriangle } from 'lucide-react';
import { useComplaints } from '../context/ComplaintContext';
import { AnimatePresence, motion } from 'framer-motion';

const CATEGORY_DATA = [
  { name: 'Electrical', value: 45, color: '#D4AF37' },
  { name: 'Plumbing', value: 30, color: '#3B82F6' },
  { name: 'Carpentry', value: 15, color: '#8B5CF6' },
  { name: 'Cleaning', value: 10, color: '#22C55E' },
];

const PERFORMANCE_DATA = [
  { name: 'Mike M.', resolved: 12, efficiency: 95 },
  { name: 'Bill P.', resolved: 8, efficiency: 88 },
  { name: 'Steve W.', resolved: 15, efficiency: 92 },
  { name: 'Sarah C.', resolved: 6, efficiency: 98 },
];

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { complaints, editComplaint, resolveComplaint, assignStaff, updateComplaintStatus } = useComplaints();
  const [userList, setUserList] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'analytics' | 'users' | 'complaints'>('analytics');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [staffMembers, setStaffMembers] = useState<any[]>([]);
  const [assigningStaff, setAssigningStaff] = useState('');
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const selectedComplaint = complaints.find(c => c.id === selectedId);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const res = await api.get('/users/maintenance');
        setStaffMembers(res.data);
      } catch (err) {
        console.error("Failed to fetch staff:", err);
      }
    };
    fetchStaff();
  }, []);

  const handleAssignSubmit = () => {
    if (selectedId && assigningStaff) {
      const selectedStaff = staffMembers.find(s => s.id === assigningStaff);
      const staffName = selectedStaff ? selectedStaff.name : assigningStaff;
      assignStaff(selectedId, staffName, user?.name || '', assigningStaff);
      setAssigningStaff('');
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUserList(res.data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUserCreated = () => {
    setIsModalOpen(false);
    fetchUsers();
  };

  const handleDeleteUser = async (id: string) => {
    if (window.confirm("Are you sure you want to permanently delete this user account? This action cannot be undone.")) {
      try {
        await api.delete(`/users/${id}`);
        fetchUsers();
      } catch (err) {
        console.error("Failed to delete user:", err);
      }
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUserId || !newPassword) return;
    setIsUpdating(true);
    try {
      await api.put(`/users/${editingUserId}/password`, { password: newPassword });
      setIsPasswordModalOpen(false);
      setNewPassword('');
      setEditingUserId(null);
      alert("Password updated successfully");
    } catch (err) {
      console.error("Failed to update password:", err);
      alert("Error updating password");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleExportData = () => {
    if (!complaints || complaints.length === 0) return;

    const headers = ['ID', 'Title', 'Category', 'Status', 'Priority', 'Student', 'Room', 'Block', 'Assigned Staff', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...complaints.map(c => [
        c.id,
        `"${c.title}"`,
        c.category,
        c.status,
        c.priority,
        c.studentName,
        c.room,
        c.block,
        typeof c.assignedStaff === 'object' ? (c.assignedStaff as any).name : (c.assignedStaff || 'Unassigned'),
        new Date(c.createdAt).toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Complaints_Export_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">Welcome back, {user?.name}</h1>
          <p className="text-secondary">Administrative control panel and operational metrics.</p>
        </div>
        <div className="flex bg-surface p-1 rounded-xl border border-white/5">
          <TabButton active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} icon={<LayoutDashboard size={16} />} label="Overview" />
          <TabButton active={activeTab === 'users'} onClick={() => setActiveTab('users')} icon={<UserCog size={16} />} label="Users" />
          <TabButton active={activeTab === 'complaints'} onClick={() => setActiveTab('complaints')} icon={<ClipboardList size={16} />} label="Complaints" />
        </div>
      </div>

      {activeTab === 'analytics' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnalyticsCard label="Monthly Requests" value={complaints.length.toString()} growth="+12%" icon={<TrendingUp size={18} className="text-green-400" />} />
            <AnalyticsCard label="Avg. Resolution" value="14.2h" growth="-2.4h" icon={<Activity size={18} className="text-blue-400" />} />
            <AnalyticsCard label="Active Users" value={userList.length.toString()} growth="+42" icon={<Users size={18} className="text-primaryAccent" />} />
            <AnalyticsCard label="CSAT Score" value="4.8/5" growth="+0.2" icon={<CheckCircle size={18} className="text-green-400" />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chart 1: Distribution */}
            <Card className="p-6 h-[400px] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold">Complaints by Category</h3>
                <button className="text-tertiary"><MoreVertical size={18} /></button>
              </div>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={CATEGORY_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {CATEGORY_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0a12', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {CATEGORY_DATA.map(item => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-secondary font-medium">{item.name} ({item.value}%)</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Chart 2: Staff Performance */}
            <Card className="p-6 h-[400px] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold">Maintenance Efficiency</h3>
                <div className="text-xs font-mono text-tertiary">TASKS RESOLVED / WEEK</div>
              </div>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={PERFORMANCE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                      contentStyle={{ backgroundColor: '#0a0a12', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    />
                    <Bar dataKey="resolved" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">User Management</h2>
            <Button onClick={() => setIsModalOpen(true)} className="shadow-gold">
              <Users size={18} /> Create Warden / Staff
            </Button>
          </div>
          <Card className="p-0 overflow-hidden" hover={false}>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 text-secondary text-xs uppercase font-semibold">
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Details</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {userList.map((u, i) => (
                    <tr key={i} className="hover:bg-white/[0.02]">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primaryAccent/10 text-primaryAccent flex items-center justify-center text-xs font-bold">
                            {u.name.charAt(0)}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium">{u.name}</span>
                            <span className="text-[10px] text-tertiary">{u.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${u.role === 'Admin' ? 'bg-primaryAccent/20 text-primaryAccent' :
                          u.role === 'Warden' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-white/5 text-secondary'
                          }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-secondary">
                        {u.role === 'Student' ? `Room ${u.room || 'N/A'}, Block ${u.block || 'N/A'}` :
                          u.role === 'Maintenance' ? `Skill: ${u.skill || 'General'}` : 'System Access'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-xs">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          Active
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditingUserId(u.id || u._id);
                              setIsPasswordModalOpen(true);
                            }}
                            className="p-1.5 hover:bg-primaryAccent/10 text-primaryAccent rounded-lg transition-colors"
                            title="Reset Password"
                          >
                            <Send size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u.id || u._id)}
                            className="p-1.5 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors"
                            title="Delete User"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'complaints' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">All System Complaints</h2>
            <Button variant="outline" onClick={handleExportData}><Download size={18} /> Export Data (CSV)</Button>
          </div>
          <div className="flex flex-col lg:flex-row gap-6">
            <Card className="flex-1 p-0 overflow-hidden" hover={false}>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5 text-secondary text-[10px] font-bold uppercase tracking-widest text-left">
                      <th className="px-6 py-4">ID & Title</th>
                      <th className="px-6 py-4">Student</th>
                      <th className="px-6 py-4">Priority</th>
                      <th className="px-6 py-4">Assigned To</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {complaints.map((c) => (
                      <tr
                        key={c.id}
                        onClick={() => setSelectedId(c.id)}
                        className={`cursor-pointer transition-colors ${selectedId === c.id ? 'bg-primaryAccent/5' : 'hover:bg-white/[0.02]'}`}
                      >
                        <td className="px-6 py-4">
                          <div className="text-xs font-mono text-tertiary mb-1">#{c.id.slice(-6)}</div>
                          <div className="font-bold text-sm">{c.title}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-xs font-medium">{c.studentName}</div>
                          <div className="text-[10px] text-tertiary uppercase">Room {c.room}</div>
                        </td>
                        <td className="px-6 py-4"><PriorityBadge priority={c.priority} /></td>
                        <td className="px-6 py-4">
                          {c.assignedStaff ? (
                            <div className="text-xs font-bold text-status-assigned flex items-center gap-1.5">
                              <Hammer size={12} /> {typeof c.assignedStaff === 'object' ? (c.assignedStaff as any).name : c.assignedStaff}
                            </div>
                          ) : (
                            <span className="text-xs text-tertiary italic">Not Assigned</span>
                          )}
                        </td>
                        <td className="px-6 py-4"><StatusBadge status={c.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <AnimatePresence>
              {selectedId && selectedComplaint && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="w-full lg:w-[350px]"
                >
                  <Card className="sticky top-8 space-y-6" hover={false}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold">Admin Action</h3>
                      <button onClick={() => setSelectedId(null)} className="p-1 hover:bg-white/10 rounded"><X size={18} /></button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="text-[10px] text-tertiary uppercase font-bold tracking-widest mb-1">Context</div>
                        <h4 className="font-bold text-sm mb-1">{selectedComplaint.title}</h4>
                        <p className="text-xs text-secondary leading-relaxed line-clamp-3">{selectedComplaint.description}</p>
                      </div>

                      <div className="pt-4 border-t border-white/5 space-y-4">
                        <Select
                          label="Assign Staff"
                          value={assigningStaff}
                          onChange={(e) => setAssigningStaff(e.target.value)}
                        >
                          <option value="" disabled>Choose Staff Member</option>
                          {staffMembers.map(s => (
                            <option key={s.id} value={s.id}>{s.name} ({s.skill || 'Staff'})</option>
                          ))}
                        </Select>
                        <Button fullWidth onClick={handleAssignSubmit} disabled={!assigningStaff} className="text-xs">
                          <Send size={14} /> Assign Task
                        </Button>
                      </div>

                      <div className="pt-4 border-t border-white/5">
                        <Button fullWidth variant="outline" className="text-xs border-red-500/50 text-red-400 hover:bg-red-500/10">
                          <AlertTriangle size={14} /> Delete Request
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      <CreateUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleUserCreated}
      />

      <Modal
        isOpen={isPasswordModalOpen}
        onClose={() => {
          setIsPasswordModalOpen(false);
          setEditingUserId(null);
          setNewPassword('');
        }}
        title="Admin: Force Password Reset"
      >
        <form onSubmit={handlePasswordUpdate} className="space-y-4">
          <div>
            <p className="text-xs text-secondary mb-4">Resetting password will take immediate effect for user ID: <span className="font-mono text-white">{editingUserId}</span></p>
            <Input
              label="New Access Password"
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              required
            />
          </div>
          <div className="pt-2">
            <Button fullWidth type="submit" disabled={isUpdating}>
              {isUpdating ? 'Applying Reset...' : 'Update Password'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

const CreateUserModal = ({ isOpen, onClose, onSuccess }: any) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Warden'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/users', formData);
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Account">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <Input
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <Input
          label="Password"
          type="password"
          value={formData.password}
          onChange={e => setFormData({ ...formData, password: e.target.value })}
          required
        />
        <Select
          label="Role"
          value={formData.role}
          onChange={e => setFormData({ ...formData, role: e.target.value })}
        >
          <option value="Warden">Warden</option>
          <option value="Admin">Admin</option>
          <option value="Maintenance">Maintenance Staff</option>
        </Select>
        {error && <p className="text-primaryAccent text-xs">{error}</p>}
        <div className="pt-4">
          <Button fullWidth type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Account'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

const TabButton = ({ active, onClick, icon, label }: any) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${active ? 'bg-primaryAccent text-bgMain shadow-gold' : 'text-secondary hover:text-white hover:bg-white/5'}`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const AnalyticsCard = ({ label, value, growth, icon }: { label: string, value: string, growth: string, icon: any }) => (
  <Card className="relative overflow-hidden group">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-tertiary text-xs uppercase tracking-widest font-bold mb-3">{label}</p>
        <p className="text-3xl font-bold mb-2">{value}</p>
        <span className={`text-xs font-medium ${growth.startsWith('+') ? 'text-green-400' : 'text-primaryAccent'}`}>
          {growth} <span className="text-tertiary font-normal">vs last month</span>
        </span>
      </div>
      <div className="p-3 rounded-xl bg-white/5 group-hover:bg-primaryAccent/10 transition-colors">
        {icon}
      </div>
    </div>
  </Card>
);
