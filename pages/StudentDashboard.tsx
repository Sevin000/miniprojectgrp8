
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import { Card, StatusBadge, PriorityBadge, Button, Modal, Input, Select } from '../components/UI';
import { Plus, Clock, CheckCircle, AlertCircle, MessageSquare, MapPin } from 'lucide-react';
import { Priority, Status } from '../types';

export const StudentDashboard: React.FC = () => {
    const { user } = useAuth();
    const { complaints, createComplaint, loading } = useComplaints();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        priority: 'Medium' as Priority,
        room: user?.studentDetails?.room || '',
        block: user?.studentDetails?.block || ''
    });

    const stats = {
        pending: complaints.filter(c => c.status === 'Pending' || c.status === 'Assigned').length,
        inProgress: complaints.filter(c => c.status === 'In Progress').length,
        resolved: complaints.filter(c => c.status === 'Resolved' || c.status === 'Completed').length
    };

    const handleCreateComplaint = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createComplaint(formData);
            setIsModalOpen(false);
            setFormData({
                title: '',
                description: '',
                category: '',
                priority: 'Medium',
                room: user?.studentDetails?.room || '',
                block: user?.studentDetails?.block || ''
            });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold mb-1 italic">Student Dashboard</h1>
                    <p className="text-secondary text-sm">Welcome back, <span className="text-primaryAccent font-bold">{user?.name}</span></p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="shadow-gold">
                    <Plus size={18} /> Lodge New Complaint
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Pending" value={stats.pending} icon={<Clock className="text-blue-400" />} />
                <StatCard label="In Progress" value={stats.inProgress} icon={<AlertCircle className="text-yellow-400" />} />
                <StatCard label="Resolved" value={stats.resolved} icon={<CheckCircle className="text-green-400" />} />
            </div>

            <Card className="p-0 overflow-hidden" hover={false}>
                <div className="px-6 py-5 border-b border-white/5 bg-elevated/50">
                    <h2 className="font-bold text-sm uppercase tracking-widest">Your Complaint History</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 text-secondary text-xs font-black uppercase tracking-[0.2em]">
                                <th className="px-6 py-5">Issue Details</th>
                                <th className="px-6 py-5">Category</th>
                                <th className="px-6 py-5">Priority</th>
                                <th className="px-6 py-5">Status</th>
                                <th className="px-6 py-5">Date Filed</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {complaints.map((c) => (
                                <tr key={c.id} className="hover:bg-white/[0.02] group">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-white group-hover:text-primaryAccent transition-colors">{c.title}</div>
                                        <div className="text-[10px] text-tertiary font-mono uppercase mt-1">ID: {c.id}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-secondary">{c.category}</span>
                                    </td>
                                    <td className="px-6 py-4"><PriorityBadge priority={c.priority} /></td>
                                    <td className="px-6 py-4"><StatusBadge status={c.status} /></td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-secondary">
                                            {new Date(c.createdAt).toLocaleDateString()}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {complaints.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-16 text-center text-tertiary italic text-sm">
                                        No complaints found. Your staying experience seems smooth!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Lodge New Complaint">
                <form onSubmit={handleCreateComplaint} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Block"
                            placeholder="e.g. A Block"
                            value={formData.block}
                            onChange={e => setFormData({ ...formData, block: e.target.value })}
                            required
                        />
                        <Input
                            label="Room Number"
                            placeholder="e.g. 101"
                            value={formData.room}
                            onChange={e => setFormData({ ...formData, room: e.target.value })}
                            required
                        />
                    </div>

                    <Select
                        label="Category"
                        value={formData.category}
                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Electrical">Electrical</option>
                        <option value="Plumbing">Plumbing</option>
                        <option value="Cleaning">Cleaning</option>
                        <option value="Canteen">Canteen</option>
                        <option value="Internet/Network">Internet/Network</option>
                        <option value="Other (Personal Affairs)">Other (Personal Affairs)</option>
                    </Select>

                    <Input
                        label="Issue Title"
                        placeholder="Brief subject of the complaint"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        required
                    />

                    <div className="space-y-1.5">
                        <label className="block text-sm text-secondary ml-1">Description</label>
                        <textarea
                            className="w-full bg-elevated border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-primaryAccent h-32"
                            placeholder="Detailed description of the issue..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                    </div>

                    <Select
                        label="Priority Level"
                        value={formData.priority}
                        onChange={e => setFormData({ ...formData, priority: e.target.value as Priority })}
                    >
                        <option value="Low">Low - Not urgent</option>
                        <option value="Medium">Medium - Regular</option>
                        <option value="High">High - Urgent</option>
                        <option value="Urgent">Urgent - Immediate attention</option>
                    </Select>

                    <div className="flex gap-4 pt-2">
                        <Button variant="ghost" fullWidth onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button fullWidth type="submit" className="shadow-gold">Submit Complaint</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

const StatCard = ({ label, value, icon }: { label: string, value: number, icon: any }) => (
    <Card className="flex items-center gap-5 p-6">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
            {icon}
        </div>
        <div>
            <p className="text-tertiary text-[10px] uppercase tracking-[0.2em] font-black mb-1">{label}</p>
            <p className="text-3xl font-bold leading-none">{value}</p>
        </div>
    </Card>
);
