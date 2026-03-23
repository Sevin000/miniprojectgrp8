
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import { Button, Card, StatusBadge, PriorityBadge, Modal, Input, Select } from '../components/UI';
import { ComplaintTimeline } from '../components/ComplaintTimeline';
import { Plus, Info, Clock, CheckCircle2, AlertCircle, UserCheck } from 'lucide-react';
import { Complaint, Priority } from '../types';
import { motion } from 'framer-motion';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { complaints, addComplaint, markAsNotified } = useComplaints();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [notifications, setNotifications] = useState<Complaint[]>([]);

  const studentComplaints = complaints.filter(c => {
    const cid = (c as any).student || c.studentId;
    const uid = user?.id || (user as any)?._id;
    return String(cid) === String(uid);
  });

  React.useEffect(() => {
    const unnotified = studentComplaints.filter(c => c.status === 'Resolved' && !c.notifiedStudent);
    if (unnotified.length > 0) {
      setNotifications(unnotified);
    }
  }, [studentComplaints.length]);

  const handleDismissNotification = (id: string) => {
    markAsNotified(id);
    setNotifications(prev => prev.filter(c => c.id !== id));
  };
  const stats = {
    total: studentComplaints.length,
    pending: studentComplaints.filter(c => c.status === 'Pending').length,
    inProgress: studentComplaints.filter(c => c.status === 'In Progress' || c.status === 'Assigned').length,
    resolved: studentComplaints.filter(c => c.status === 'Resolved' || c.status === 'Completed').length,
  };

  const handleRowClick = (complaint: Complaint) => {
    setSelectedComplaint(complaint)
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8 relative">
      {notifications.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 max-w-sm w-full animate-in slide-in-from-right-full duration-500">
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-green-500/90 backdrop-blur text-white p-4 rounded-xl shadow-2xl border border-white/20 flex justify-between items-center"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">Resolution Alert</p>
                <p className="text-sm font-medium">Your complaint <span className="font-bold underline">#{n.id.slice(-4)}</span>: "{n.title}" has been resolved!</p>
              </div>
              <button
                onClick={() => handleDismissNotification(n.id)}
                className="bg-white/20 hover:bg-white/40 p-1 rounded-full transition-colors ml-4"
              >
                <Plus className="rotate-45" size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">Welcome, {user?.name}</h1>
          <p className="text-secondary text-sm md:text-base">Track your grievance requests for {user?.studentDetails?.block || user?.block || 'Not Assigned'}, Room {user?.studentDetails?.room || user?.room || 'Not Assigned'}</p>
        </motion.div>
        <Button onClick={() => setIsNewModalOpen(true)} className="py-3 px-6 shadow-gold w-full md:w-auto">
          <Plus size={20} />
          New Complaint
        </Button>
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <StatCard label="Total Filed" value={stats.total} icon={<Info size={20} className="text-blue-400" />} />
        <StatCard label="Pending" value={stats.pending} icon={<Clock size={20} className="text-yellow-400" />} />
        <StatCard label="In Progress" value={stats.inProgress} icon={<AlertCircle size={20} className="text-purple-400" />} />
        <StatCard label="Resolved" value={stats.resolved} icon={<CheckCircle2 size={20} className="text-green-400" />} />
      </motion.div>

      <div className="space-y-4">
        <h2 className="font-bold text-lg px-1 flex items-center justify-between">
          My Complaints
          <span className="text-xs bg-white/5 px-2 py-1 rounded text-tertiary uppercase tracking-widest">{studentComplaints.length} Records</span>
        </h2>

        <Card className="hidden md:block overflow-hidden p-0" hover={false}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-secondary text-xs uppercase font-bold tracking-widest">
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Complaint Title</th>
                  <th className="px-6 py-4">Assigned Staff</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {studentComplaints.map((c) => (
                  <tr
                    key={c.id}
                    className="hover:bg-white/[0.02] cursor-pointer transition-colors"
                    onClick={() => handleRowClick(c)}
                  >
                    <td className="px-6 py-4 text-sm font-mono text-secondary">{c.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{c.title}</div>
                      <div className="text-[10px] text-tertiary mt-0.5 uppercase">Updated {new Date(c.updatedAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      {c.assignedStaff ? (
                        <div className="flex items-center gap-2">
                          <UserCheck size={14} className="text-status-assigned" />
                          <span className="text-sm font-medium text-status-assigned">{c.assignedStaff}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-tertiary italic">Not assigned yet</span>
                      )}
                    </td>
                    <td className="px-6 py-4"><PriorityBadge priority={c.priority} /></td>
                    <td className="px-6 py-4"><StatusBadge status={c.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-primaryAccent hover:underline text-xs font-bold uppercase tracking-wide">View Timeline</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="grid md:hidden grid-cols-1 gap-4">
          {studentComplaints.map((c) => (
            <Card key={c.id} className="p-4" onClick={() => handleRowClick(c)}>
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-mono text-tertiary">{c.id}</span>
                <StatusBadge status={c.status} />
              </div>
              <h3 className="font-bold mb-1 text-white">{c.title}</h3>
              {c.assignedStaff && (
                <div className="mb-3 text-[10px] uppercase font-bold text-status-assigned flex items-center gap-1.5">
                  <UserCheck size={12} /> Assigned to: {c.assignedStaff}
                </div>
              )}
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <PriorityBadge priority={c.priority} />
                <span className="text-[10px] text-tertiary uppercase">{c.category}</span>
              </div>
            </Card>
          ))}
          {studentComplaints.length === 0 && (
            <div className="text-center py-10 text-secondary text-sm italic">
              No complaints found. Start by creating a new one!
            </div>
          )}
        </div>
      </div>

      <NewComplaintModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        user={user}
        onSubmit={(data) => {
          addComplaint(data);
          setIsNewModalOpen(false);
        }}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Resolution Timeline - ${selectedComplaint?.id}`}
      >
        {selectedComplaint && (
          <div className="space-y-6">
            <div className="flex flex-col gap-2 pb-6 border-b border-white/5">
              <h4 className="text-xl font-bold">{selectedComplaint.title}</h4>
              <p className="text-secondary text-sm leading-relaxed">{selectedComplaint.description}</p>
            </div>

            <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              <h5 className="text-xs font-bold mb-6 uppercase tracking-widest text-tertiary flex items-center gap-2">
                <Clock size={14} /> Update History
              </h5>
              <ComplaintTimeline events={selectedComplaint.timeline} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

const StatCard = ({ label, value, icon }: { label: string, value: number, icon: any }) => (
  <Card className="flex items-center justify-between p-6">
    <div>
      <p className="text-tertiary text-xs uppercase tracking-widest font-bold mb-1">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
      {icon}
    </div>
  </Card>
);

const NewComplaintModal = ({ isOpen, onClose, onSubmit, user }: any) => {
  const [data, setData] = useState({
    title: '',
    category: 'Electrical',
    priority: 'Medium' as Priority,
    description: '',
    room: user?.studentDetails?.room || user?.room || '302',
    block: user?.studentDetails?.block || user?.block || 'C-Block'
  });

  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.category === 'Other' && !data.description.trim()) {
      setError('Description is required for category "Other"');
      return;
    }
    setError('');
    onSubmit(data);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Register New Complaint">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Room Number" value={data.room} readOnly disabled className="opacity-40" />
          <Input label="Block" value={data.block} readOnly disabled className="opacity-40" />
        </div>
        <Select label="Category" value={data.category} onChange={e => {
          setData({ ...data, category: e.target.value });
          setError('');
        }}>
          <option>Electrical</option>
          <option>Plumbing</option>
          <option>Cleaning</option>
          <option>Canteen</option>
          <option>Internet/Network</option>
          <option>Other (Personal Affairs)</option>
        </Select>
        <Input
          label="Complaint Title"
          placeholder="e.g., Light flickering, leaking tap"
          value={data.title}
          onChange={e => setData({ ...data, title: e.target.value })}
          required
        />
        <Select label="Priority" value={data.priority} onChange={e => setData({ ...data, priority: e.target.value as Priority })}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent (Immediate attention)</option>
        </Select>
        <div className="w-full">
          <label className="block text-xs font-bold text-tertiary uppercase tracking-widest mb-2 ml-1">
            Issue Context {data.category.includes('Other') && <span className="text-primaryAccent">*</span>}
          </label>
          <textarea
            className={`w-full bg-elevated border ${error ? 'border-primaryAccent' : 'border-white/10'} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primaryAccent h-32 text-sm leading-relaxed`}
            placeholder={data.category.includes('Other') ? "REQUIRED: Please provide details about your personal affairs or other issues..." : "Please provide details about the issue..."}
            value={data.description}
            onChange={e => {
              setData({ ...data, description: e.target.value });
              if (error) setError('');
            }}
            required
          />
          {error && <p className="text-primaryAccent text-xs mt-1 ml-1">{error}</p>}
        </div>
        <div className="mt-6 pt-6 border-t border-white/5">
          <Button fullWidth type="submit" className="py-3 shadow-gold">Submit Complaint</Button>
        </div>
      </form>
    </Modal>
  );
};
