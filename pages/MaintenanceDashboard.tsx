
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import { Card, StatusBadge, PriorityBadge, Button, Modal } from '../components/UI';
import { ClipboardCheck, Hammer, CheckSquare, MessageSquare, AlertTriangle, MapPin } from 'lucide-react';
import { Complaint, Status } from '../types';

export const MaintenanceDashboard: React.FC = () => {
  const { user } = useAuth();
  const { complaints, updateComplaintStatus } = useComplaints();
  const [selectedTask, setSelectedTask] = useState<Complaint | null>(null);
  const [workNote, setWorkNote] = useState('');

  // Maintenance staff only receive their  assigned tasks from the server, 
  // so we can use the complaints array directly.
  const myTasks = complaints;

  const stats = {
    assigned: myTasks.filter(c => c.status === 'Assigned').length,
    inProgress: myTasks.filter(c => c.status === 'In Progress').length,
    completedToday: myTasks.filter(c => c.status === 'Completed' || c.status === 'Resolved').length
  };

  const handleUpdateStatus = (status: Status) => {
    if (selectedTask) {
      updateComplaintStatus(selectedTask.id, status, workNote, user?.name || '');
      setWorkNote('');
      setSelectedTask(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-1">Maintenance Dashboard</h1>
        <p className="text-secondary text-sm">Task queue for <span className="text-primaryAccent font-bold">{user?.name}</span> ({user?.maintenanceDetails?.skill || 'General'} Specialist)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Pending Starts" value={stats.assigned} icon={<ClipboardCheck className="text-blue-400" />} />
        <StatCard label="Active Repair" value={stats.inProgress} icon={<Hammer className="text-yellow-400" />} />
        <StatCard label="Done Today" value={stats.completedToday} icon={<CheckSquare className="text-green-400" />} />
      </div>

      <Card className="p-0 overflow-hidden" hover={false}>
        <div className="px-6 py-5 border-b border-white/5 bg-elevated/50">
          <h2 className="font-bold text-sm uppercase tracking-widest">Assigned Work Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-secondary text-xs font-black uppercase tracking-[0.2em]">
                <th className="px-6 py-5">Order Details</th>
                <th className="px-6 py-5">Location</th>
                <th className="px-6 py-5">Priority</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {myTasks.map((t) => (
                <tr
                  key={t.id}
                  className={`hover:bg-white/[0.02] group transition-all duration-200 ${t.priority === 'High'
                    ? 'border-l-4 border-red-500'
                    : t.priority === 'Medium'
                      ? 'border-l-4 border-yellow-500'
                      : 'border-l-4 border-green-500/40'
                    }`}
                >
                  <td className="px-6 py-4">
                    <div className="font-bold text-white group-hover:text-primaryAccent transition-colors">{t.title}</div>
                    <div className="text-[10px] text-tertiary font-mono uppercase mt-1">
                      {t.id} • {t.category}
                    </div>
                    <div className="text-[10px] text-primaryAccent/70 font-bold uppercase mt-0.5">
                      Student: {t.studentName || 'Unknown'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-secondary">
                      <MapPin size={14} className="text-tertiary" />
                      {t.block}, {t.room}
                    </div>
                  </td>
                  <td className="px-6 py-4"><PriorityBadge priority={t.priority} /></td>
                  <td className="px-6 py-4"><StatusBadge status={t.status} /></td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="outline" onClick={() => setSelectedTask(t)} className="text-[10px] py-1.5 font-black uppercase tracking-widest">
                      Manage Order
                    </Button>
                  </td>
                </tr>
              ))}
              {myTasks.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center text-tertiary italic text-sm">
                    You currently have no assigned tasks. Rest and recharge!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        title={`Work Order Control: ${selectedTask?.id}`}
      >
        {selectedTask && (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">{selectedTask.title}</h3>
                <div className="flex gap-2 text-[10px] text-secondary mt-2">
                  <span className="bg-white/5 px-2 py-0.5 rounded uppercase font-bold tracking-wider">{selectedTask.category}</span>
                  <span className="bg-white/5 px-2 py-0.5 rounded uppercase font-bold tracking-wider border border-white/5">Room {selectedTask.room}</span>
                </div>
              </div>
              <PriorityBadge priority={selectedTask.priority} />
            </div>

            <div className="p-4 bg-elevated border border-white/5 rounded-xl text-sm text-secondary leading-relaxed italic">
              "{selectedTask.description}"
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-tertiary uppercase tracking-[0.2em] flex items-center gap-2">
                <MessageSquare size={14} /> Completion Notes / Activity Log
              </label>
              <textarea
                className="w-full bg-elevated border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-primaryAccent h-28 leading-relaxed"
                placeholder="Briefly describe the work done or current status..."
                value={workNote}
                onChange={e => setWorkNote(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                {/* Stage 1: Initial Start */}
                {selectedTask.status === 'Assigned' && (
                  <Button fullWidth onClick={() => handleUpdateStatus('In Progress')} className="py-3 font-black text-[11px] uppercase tracking-widest shadow-gold">
                    Initialize Repair
                  </Button>
                )}

                {/* Stage 2: Resuming or Completing from Pending */}
                {selectedTask.status === 'Pending' && (
                  <>
                    <Button fullWidth onClick={() => handleUpdateStatus('In Progress')} className="py-3 font-black text-[11px] uppercase tracking-widest shadow-gold" disabled={!workNote.trim()}>
                      Resume Repair
                    </Button>
                    <Button fullWidth onClick={() => handleUpdateStatus('Completed')} className="py-3 bg-status-completed text-bgMain font-black text-[11px] uppercase tracking-widest shadow-lg" disabled={!workNote.trim()}>
                      Submit Completion
                    </Button>
                  </>
                )}

                {/* Stage 3: Standard Progress Updates */}
                {selectedTask.status === 'In Progress' && (
                  <Button fullWidth onClick={() => handleUpdateStatus('Completed')} className="py-3 bg-status-completed text-bgMain border-0 font-black text-[11px] uppercase tracking-widest hover:scale-[1.02] shadow-lg" disabled={!workNote.trim()}>
                    Submit Completion
                  </Button>
                )}

                {/* Universal Action: Move to Pending */}
                {(selectedTask.status === 'Assigned' || selectedTask.status === 'In Progress') && (
                  <Button
                    fullWidth
                    variant="outline"
                    onClick={() => handleUpdateStatus('Pending')}
                    className="py-3 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 font-black text-[11px] uppercase tracking-widest"
                    disabled={!workNote.trim()}
                  >
                    Hold (Pending)
                  </Button>
                )}
              </div>

              {(!workNote.trim() && (selectedTask.status === 'In Progress' || selectedTask.status === 'Pending')) && (
                <p className="text-[10px] text-red-400 text-center font-medium animate-pulse">
                  Please provide a reason or progress update in the notes.
                </p>
              )}

              <Button variant="ghost" fullWidth onClick={() => setSelectedTask(null)} className="text-[11px] font-bold uppercase">Close Panel</Button>
            </div>

            <div className="flex items-center gap-3 text-[10px] text-amber-500 bg-amber-500/5 p-4 rounded-xl border border-amber-500/10">
              <AlertTriangle size={16} className="shrink-0" />
              <p className="leading-relaxed">Safety Protocol: Ensure all power sources are isolated before work. Log all component replacements in the notes.</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

const StatCard = ({ label, value, icon }: { label: string, value: number, icon: any }) => (
  <Card className="flex items-center gap-5 p-6">
    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl shrink-0">
      {icon}
    </div>
    <div>
      <p className="text-tertiary text-[10px] uppercase tracking-[0.2em] font-black mb-1">{label}</p>
      <p className="text-3xl font-bold leading-none">{value}</p>
    </div>
  </Card>
);
