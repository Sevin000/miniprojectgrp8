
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
  const { complaints, addComplaint } = useComplaints();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  const studentComplaints = complaints.filter(c => c.studentId === user?.id);
  const stats = {
    total: studentComplaints.length,
    pending: studentComplaints.filter(c => c.status === 'Pending').length,
    inProgress: studentComplaints.filter(c => c.status === 'In Progress' || c.status === 'Assigned').length,
    resolved: studentComplaints.filter(c => c.status === 'Resolved' || c.status === 'Completed').length,
  };

  const handleRowClick = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">Welcome, {user?.name}</h1>
          <p className="text-secondary text-sm md:text-base">Track your grievance requests for {user?.block}, Room {user?.room}</p>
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
    room: user?.room || '302',
    block: user?.block || 'C-Block'
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Register New Complaint">
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(data); }} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Room Number" value={data.room} readOnly disabled className="opacity-40" />
          <Input label="Block" value={data.block} readOnly disabled className="opacity-40" />
        </div>
        <Select label="Category" value={data.category} onChange={e => setData({...data, category: e.target.value})}>
          <option>Electrical</option>
          <option>Plumbing</option>
          <option>Carpentry</option>
          <option>Cleaning</option>
          <option>Internet/Network</option>
          <option>Other</option>
        </Select>
        <Input label="Complaint Title" placeholder="e.g., Light flickering, leaking tap" value={data.title} onChange={e => setData({...data, title: e.target.value})} required />
        <Select label="Priority" value={data.priority} onChange={e => setData({...data, priority: e.target.value as Priority})}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent (Immediate attention)</option>
        </Select>
        <div className="w-full">
          <label className="block text-xs font-bold text-tertiary uppercase tracking-widest mb-2 ml-1">Issue Context</label>
          <textarea 
            className="w-full bg-elevated border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primaryAccent h-32 text-sm leading-relaxed"
            placeholder="Please provide details about the issue..."
            value={data.description}
            onChange={e => setData({...data, description: e.target.value})}
            required
          />
        </div>
        <div className="mt-6 pt-6 border-t border-white/5">
          <Button fullWidth type="submit" className="py-3 shadow-gold">Submit Complaint</Button>
        </div>
      </form>
    </Modal>
  );
};
