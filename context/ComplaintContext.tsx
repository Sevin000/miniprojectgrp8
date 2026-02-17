
import React, { createContext, useContext, useState } from 'react';
import { Complaint, Status, Priority, TimelineEvent } from '../types';

interface ComplaintContextType {
  complaints: Complaint[];
  addComplaint: (data: Partial<Complaint>) => void;
  updateComplaintStatus: (id: string, status: Status, note: string, updatedBy: string) => void;
  assignStaff: (id: string, staffName: string, wardenName: string) => void;
}

const ComplaintContext = createContext<ComplaintContextType | undefined>(undefined);

const MOCK_COMPLAINTS: Complaint[] = [
  {
    id: 'CMP-1001',
    studentId: 'student-1',
    studentName: 'Alex Student',
    room: '302',
    block: 'C-Block',
    category: 'Electrical',
    title: 'Ceiling Fan Not Working',
    description: 'The regulator is working but the fan is making noise and spinning slowly.',
    priority: 'Medium',
    status: 'In Progress',
    assignedStaff: 'Mike Maintenance',
    assignedWarden: 'John Warden',
    createdAt: '2023-11-20T10:00:00Z',
    updatedAt: '2023-11-21T09:00:00Z',
    timeline: [
      { id: '1', status: 'Pending', updatedBy: 'Alex Student', date: '2023-11-20T10:00:00Z', note: 'Complaint submitted' },
      { id: '2', status: 'Assigned', updatedBy: 'John Warden', date: '2023-11-20T14:00:00Z', note: 'Task Assigned to Mike Maintenance (Electrical Specialist)' },
      { id: '3', status: 'In Progress', updatedBy: 'Mike Maintenance', date: '2023-11-21T09:00:00Z', note: 'Checking the motor capacitor.' },
    ]
  },
  {
    id: 'CMP-1002',
    studentId: 'student-1',
    studentName: 'Alex Student',
    room: '302',
    block: 'C-Block',
    category: 'Plumbing',
    title: 'Tap Leakage in Bathroom',
    description: 'The tap in the attached bathroom is leaking continuously.',
    priority: 'Low',
    status: 'Pending',
    createdAt: '2023-11-22T08:30:00Z',
    updatedAt: '2023-11-22T08:30:00Z',
    timeline: [
      { id: 't1', status: 'Pending', updatedBy: 'Alex Student', date: '2023-11-22T08:30:00Z', note: 'Complaint submitted' },
    ]
  }
];

export const ComplaintProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [complaints, setComplaints] = useState<Complaint[]>(MOCK_COMPLAINTS);

  const addComplaint = (data: Partial<Complaint>) => {
    const newComplaint: Complaint = {
      id: `CMP-${Math.floor(1000 + Math.random() * 9000)}`,
      studentId: data.studentId || 'student-1',
      studentName: data.studentName || 'Alex Student',
      room: data.room || 'N/A',
      block: data.block || 'N/A',
      category: data.category || 'General',
      title: data.title || 'Untitled',
      description: data.description || '',
      priority: data.priority || 'Medium',
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      timeline: [
        { 
          id: Math.random().toString(), 
          status: 'Pending', 
          updatedBy: data.studentName || 'Alex Student', 
          date: new Date().toISOString(), 
          note: 'Complaint submitted' 
        }
      ],
      ...data
    } as Complaint;

    setComplaints(prev => [newComplaint, ...prev]);
  };

  const updateComplaintStatus = (id: string, status: Status, note: string, updatedBy: string) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === id) {
        const newEvent: TimelineEvent = {
          id: Math.random().toString(),
          status,
          updatedBy,
          date: new Date().toISOString(),
          note
        };
        return {
          ...c,
          status,
          updatedAt: new Date().toISOString(),
          timeline: [...c.timeline, newEvent]
        };
      }
      return c;
    }));
  };

  const assignStaff = (id: string, staffName: string, wardenName: string) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === id) {
        const newEvent: TimelineEvent = {
          id: Math.random().toString(),
          status: 'Assigned',
          updatedBy: wardenName,
          date: new Date().toISOString(),
          note: `Task Assigned to ${staffName} by ${wardenName}.`
        };
        return {
          ...c,
          status: 'Assigned',
          assignedStaff: staffName,
          assignedWarden: wardenName,
          updatedAt: new Date().toISOString(),
          timeline: [...c.timeline, newEvent]
        };
      }
      return c;
    }));
  };

  return (
    <ComplaintContext.Provider value={{ complaints, addComplaint, updateComplaintStatus, assignStaff }}>
      {children}
    </ComplaintContext.Provider>
  );
};

export const useComplaints = () => {
  const context = useContext(ComplaintContext);
  if (context === undefined) throw new Error('useComplaints must be used within a ComplaintProvider');
  return context;
};
