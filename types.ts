
export type Role = 'Student' | 'Warden' | 'Maintenance' | 'Admin' | 'Guest';

export type Status = 'Pending' | 'Assigned' | 'In Progress' | 'Completed' | 'Resolved' | 'Rejected';

export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  studentDetails?: {
    registerNumber: string;
    block: string;
    room: string;
  };
  maintenanceDetails?: {
    skill: string;
    phone: string;
  };
  avatar?: string;
  token?: string;
}

export interface TimelineEvent {
  id: string;
  status: Status;
  updatedBy: string;
  date: string;
  note: string;
}

export interface Complaint {
  id: string;
  student: string | { id: string, name: string, email: string };
  studentName: string;
  room: string;
  block: string;
  category: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignedStaff?: string | { id: string, name: string };
  assignedWarden?: string | { id: string, name: string };
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}
