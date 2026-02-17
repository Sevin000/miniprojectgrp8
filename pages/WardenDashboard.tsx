
import React, { useState, useEffect } from 'react';
import api from '../src/api/axios';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import { Card, StatusBadge, PriorityBadge, Button, Input, Select } from '../components/UI';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Users,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
  UserCheck,
  Send,
  X,
  Hammer
} from 'lucide-react';
import { Complaint, Status } from '../types';



export const WardenDashboard: React.FC = () => {
  const { user } = useAuth();
  const { complaints, assignStaff, updateComplaintStatus } = useComplaints();
  const [filter, setFilter] = useState<Status | 'All'>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [assigningStaff, setAssigningStaff] = useState('');
  const [staffMembers, setStaffMembers] = useState<any[]>([]);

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

  const filtered = complaints.filter(c => {
    const matchesFilter = filter === 'All' || c.status === filter;
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const selectedComplaint = complaints.find(c => c.id === selectedId);

  const stats = {
    pending: complaints.filter(c => c.status === 'Pending').length,
    assignedToday: complaints.filter(c => c.status === 'Assigned').length,
    completed: complaints.filter(c => c.status === 'Completed').length,
    highPriority: complaints.filter(c => c.priority === 'High' || c.priority === 'Urgent').length,
  };

  const handleAssignSubmit = () => {
    if (selectedId && assigningStaff) {
      const selectedStaff = staffMembers.find(s => s.id === assigningStaff);
      const staffName = selectedStaff ? selectedStaff.name : assigningStaff;
      assignStaff(selectedId, staffName, user?.name || '', assigningStaff);
      setAssigningStaff('');
    }
  };

  const handleResolve = () => {
    if (selectedId) {
      updateComplaintStatus(selectedId, 'Resolved', 'Final resolution verified by Warden.', user?.name || '');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-2xl md:text-3xl font-bold mb-1 text-primaryAccent">Hello, {user?.name}</h1>
          <p className="text-secondary text-sm">Warden Dashboard • {user?.email}</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        <StatCard label="Pending" value={stats.pending} icon={<Clock className="text-yellow-400" />} />
        <StatCard label="Assigned" value={stats.assignedToday} icon={<UserCheck className="text-blue-400" />} />
        <StatCard label="Review" value={stats.completed} icon={<CheckCircle2 className="text-green-400" />} />
        <StatCard label="Critical" value={stats.highPriority} icon={<AlertTriangle className="text-red-400" />} />
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-4 min-w-0">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface p-3 rounded-xl border border-white/5">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" size={16} />
              <input
                type="text"
                placeholder="Search requests..."
                className="w-full bg-elevated border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primaryAccent"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-tertiary" />
              <select
                className="bg-elevated border border-white/10 rounded-lg px-3 py-2 text-[10px] font-bold uppercase tracking-wider focus:outline-none"
                value={filter}
                onChange={e => setFilter(e.target.value as any)}
              >
                <option value="All">All Items</option>
                <option value="Pending">Pending</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <Card className="p-0 overflow-hidden" hover={false}>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 text-secondary text-[10px] font-bold uppercase tracking-widest">
                    <th className="px-6 py-4">Complaint</th>
                    <th className="px-6 py-4">Requester</th>
                    <th className="px-6 py-4">Assigned To</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filtered.map((c) => (
                    <tr
                      key={c.id}
                      onClick={() => setSelectedId(c.id)}
                      className={`cursor-pointer transition-colors ${selectedId === c.id ? 'bg-primaryAccent/5' : 'hover:bg-white/[0.02]'}`}
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-sm">{c.title}</div>
                        <div className="flex gap-2 items-center">
                          <span className="text-[10px] text-tertiary font-mono">{c.id}</span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-primaryAccent uppercase font-bold">{c.category}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium">{c.studentName}</div>
                        <div className="text-[10px] text-secondary uppercase">Room {c.room}</div>
                      </td>
                      <td className="px-6 py-4">
                        {c.assignedStaff ? (
                          <div className="text-xs font-bold text-status-assigned flex items-center gap-1.5">
                            <Hammer size={12} /> {c.assignedStaff}
                          </div>
                        ) : (
                          <span className="text-xs text-tertiary">Unassigned</span>
                        )}
                      </td>
                      <td className="px-6 py-4"><StatusBadge status={c.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <AnimatePresence>
          {selectedId && selectedComplaint && (
            <motion.div
              key={selectedId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="fixed inset-0 lg:static lg:inset-auto z-50 lg:z-0 lg:block w-full lg:w-[400px]"
            >
              <div className="absolute inset-0 bg-black/80 lg:hidden" onClick={() => setSelectedId(null)} />

              <Card className="relative h-full lg:h-auto lg:sticky lg:top-8 flex flex-col space-y-6 bg-surface border-0 lg:border border-white/5 rounded-none lg:rounded-2xl" hover={false}>
                <div className="flex items-center justify-between p-6 lg:p-0 border-b lg:border-0 border-white/5">
                  <h3 className="text-xl font-bold">Action Center</h3>
                  <button onClick={() => setSelectedId(null)} className="p-2 hover:bg-white/10 rounded-full"><X size={20} /></button>
                </div>

                <div className="p-6 lg:p-0 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
                  <div className="space-y-4">
                    <div className="p-4 bg-elevated rounded-xl border border-white/5">
                      <div className="text-[10px] text-tertiary mb-2 uppercase font-bold tracking-widest">Requester Information</div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primaryAccent/10 flex items-center justify-center text-primaryAccent">
                          <Users size={18} />
                        </div>
                        <div>
                          <div className="font-bold text-sm">{selectedComplaint.studentName}</div>
                          <div className="text-[10px] text-secondary uppercase">{selectedComplaint.block} • Room {selectedComplaint.room}</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-tertiary mb-1 uppercase font-bold tracking-widest">Subject & Context</div>
                      <h4 className="font-bold text-white mb-2">{selectedComplaint.title}</h4>
                      <p className="text-secondary text-sm leading-relaxed mb-4">{selectedComplaint.description}</p>
                      <PriorityBadge priority={selectedComplaint.priority} />
                    </div>

                    <div className="pt-6 border-t border-white/5 space-y-5">
                      <div className="space-y-4">
                        <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-primaryAccent">Assign Maintenance Staff</h5>

                        <div className="space-y-2">
                          <label className="text-[10px] text-tertiary uppercase font-bold">Select Specialist</label>
                          <Select
                            value={assigningStaff}
                            onChange={(e) => setAssigningStaff(e.target.value)}
                            className="text-xs"
                          >
                            <option value="" disabled>Choose Staff Member</option>
                            {staffMembers.map(s => (
                              <option key={s.id} value={s.id}>{s.name} ({s.maintenanceDetails?.skill || 'General'})</option>
                            ))}
                          </Select>
                        </div>

                        <Button
                          fullWidth
                          onClick={handleAssignSubmit}
                          disabled={!assigningStaff}
                          className={`py-3 text-[11px] font-black uppercase tracking-widest ${!assigningStaff ? 'opacity-50 grayscale cursor-not-allowed' : 'shadow-gold'}`}
                        >
                          <Send size={14} /> Assign Task to Staff
                        </Button>

                        {!selectedComplaint.assignedStaff && (
                          <p className="text-[10px] text-amber-500/80 bg-amber-500/5 p-2 rounded border border-amber-500/10 italic text-center">
                            Note: Assign maintenance staff to initiate progress tracking.
                          </p>
                        )}
                      </div>

                      {selectedComplaint.status === 'Completed' && (
                        <div className="pt-4 border-t border-white/5 space-y-3">
                          <div className="p-3 bg-green-500/5 border border-green-500/10 rounded-lg text-green-400 text-[10px] flex items-center gap-2 font-bold uppercase tracking-wider">
                            <CheckCircle2 size={14} /> Ready for resolution audit
                          </div>
                          <Button fullWidth onClick={handleResolve} className="py-3 bg-green-600 text-white shadow-none text-xs font-bold uppercase tracking-widest">
                            Verify & Resolve Ticket
                          </Button>
                        </div>
                      )}

                      {selectedComplaint.assignedStaff && (
                        <div className="pt-4 border-t border-white/5">
                          <div className="text-[10px] text-tertiary uppercase font-black tracking-[0.2em] mb-3">Current Assignment</div>
                          <div className="flex items-center justify-between p-4 bg-elevated rounded-xl border border-white/5">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-status-assigned/10 flex items-center justify-center text-status-assigned">
                                <Hammer size={16} />
                              </div>
                              <span className="font-bold text-sm text-white">{selectedComplaint.assignedStaff}</span>
                            </div>
                            <StatusBadge status={selectedComplaint.status} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon }: { label: string, value: number, icon: any }) => (
  <Card className="flex items-center gap-4 p-5">
    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-lg shrink-0">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-2xl font-bold leading-none mb-0.5">{value}</p>
      <p className="text-tertiary text-[10px] uppercase tracking-widest font-black truncate">{label}</p>
    </div>
  </Card>
);
