import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Complaint, Status, TimelineEvent } from '../types';
import api from '../src/api/axios';
import { useAuth } from './AuthContext';

interface ComplaintContextType {
  complaints: Complaint[];
  loading: boolean;
  error: string | null;
  fetchComplaints: () => Promise<void>;
  addComplaint: (data: Partial<Complaint>) => Promise<void>;
  updateComplaintStatus: (id: string, status: Status, note: string, updatedBy: string) => Promise<void>;
  assignStaff: (id: string, staffName: string, wardenName: string, staffId: string) => Promise<void>;
  resolveComplaint: (id: string) => Promise<void>;
  editComplaint: (id: string, data: Partial<Complaint>) => Promise<void>;
}

const ComplaintContext = createContext<ComplaintContextType | undefined>(undefined);

export const ComplaintProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchComplaints = useCallback(async () => {
    if (!isAuthenticated || !user) return;

    setLoading(true);
    try {
      let endpoint = '/complaints';

      if (user.role === 'Student') {
        endpoint = '/complaints/my';
      } else if (user.role === 'Maintenance') {
        endpoint = '/complaints/assigned';
      }
      // Warden and Admin use /complaints (default)

      const res = await api.get(endpoint);
      setComplaints(res.data);
      setError(null);
    } catch (err: any) {
      console.error("Failed to fetch complaints:", err);
      setError(err.response?.data?.message || "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  }, [user, isAuthenticated]);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const addComplaint = async (data: Partial<Complaint>) => {
    setLoading(true);
    try {
      await api.post('/complaints', data);
      await fetchComplaints(); // Refresh list
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create complaint");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateComplaintStatus = async (id: string, status: Status, note: string, updatedBy: string) => {
    try {
      await api.put(`/complaints/update-status/${id}`, { status, note });
      await fetchComplaints();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update status");
      throw err;
    }
  };

  const assignStaff = async (id: string, staffName: string, wardenName: string, staffId: string) => {
    try {
      await api.put(`/complaints/assign/${id}`, { staffId });
      await fetchComplaints();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to assign staff");
      throw err;
    }
  };

  const resolveComplaint = async (id: string) => {
    try {
      await api.put(`/complaints/resolve/${id}`);
      await fetchComplaints();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to resolve complaint");
      throw err;
    }
  };

  const editComplaint = async (id: string, data: Partial<Complaint>) => {
    try {
      await api.put(`/complaints/${id}`, data);
      await fetchComplaints();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to edit complaint");
      throw err;
    }
  };

  return (
    <ComplaintContext.Provider value={{
      complaints,
      loading,
      error,
      fetchComplaints,
      addComplaint,
      updateComplaintStatus,
      assignStaff,
      resolveComplaint,
      editComplaint
    }}>
      {children}
    </ComplaintContext.Provider>
  );
};

export const useComplaints = () => {
  const context = useContext(ComplaintContext);
  if (context === undefined) throw new Error('useComplaints must be used within a ComplaintProvider');
  return context;
};
