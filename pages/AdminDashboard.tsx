
import React from 'react';
import { Card, Button } from '../components/UI';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { TrendingUp, Users, Activity, CheckCircle, MoreVertical, Download } from 'lucide-react';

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
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">System Intelligence</h1>
          <p className="text-secondary">Administrative control panel and operational metrics.</p>
        </div>
        <Button variant="outline">
          <Download size={18} /> Export Reports
        </Button>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnalyticsCard label="Monthly Requests" value="342" growth="+12%" icon={<TrendingUp size={18} className="text-green-400" />} />
        <AnalyticsCard label="Avg. Resolution" value="14.2h" growth="-2.4h" icon={<Activity size={18} className="text-blue-400" />} />
        <AnalyticsCard label="Active Users" value="2.8k" growth="+42" icon={<Users size={18} className="text-primaryAccent" />} />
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

      {/* User Management Table */}
      <Card className="p-0 overflow-hidden" hover={false}>
        <div className="px-6 py-5 border-b border-white/5 bg-elevated/50 flex items-center justify-between">
          <h2 className="font-bold">Recent User Activity</h2>
          <Button variant="ghost" className="text-xs py-1 px-2">View All Users</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-secondary text-xs uppercase font-semibold">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Department/Block</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'Alex Student', role: 'Student', loc: 'C-Block', status: 'Online' },
                { name: 'John Warden', role: 'Warden', loc: 'Main Office', status: 'Online' },
                { name: 'Mike Maintenance', role: 'Staff', loc: 'Electrical', status: 'Busy' },
                { name: 'Bill Plumbing', role: 'Staff', loc: 'Plumbing', status: 'Offline' },
              ].map((u, i) => (
                <tr key={i} className="hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primaryAccent/10 text-primaryAccent flex items-center justify-center text-xs font-bold">
                        {u.name.charAt(0)}
                      </div>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-secondary">{u.role}</td>
                  <td className="px-6 py-4 text-sm text-secondary">{u.loc}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs">
                      <div className={`w-2 h-2 rounded-full ${u.status === 'Online' ? 'bg-green-500' : u.status === 'Busy' ? 'bg-amber-500' : 'bg-tertiary'}`}></div>
                      {u.status}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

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
