
export type Role = 'Student' | 'Warden' | 'Maintenance' | 'Admin' | 'Guest';

export type Status = 'Pending' | 'Assigned' | 'In Progress' | 'Completed' | 'Resolved' | 'Rejected';

export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  skill?: string; // Specialization for maintenance staff
  registerNumber?: string;
  block?: string;
  room?: string;
  avatar?: string;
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
  studentId: string;
  studentName: string;
  room: string;
  block: string;
  category: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignedStaff?: string;
  assignedWarden?: string;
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
