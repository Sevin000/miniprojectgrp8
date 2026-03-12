import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Complaint, Status, TimelineEvent } from '../types';
import api from '../src/api/axios';
import { useAuth } from './AuthContext';

interface ComplaintContextType {
  complaints: Complaint[];
  loading: boolean;
  error: string | null;
  fetchComplaints: () => Promise<void>;
  updateComplaintStatus: (id: string, status: Status, note: string, updatedBy: string) => Promise<void>;
  createComplaint: (complaintData: any) => Promise<void>;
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
      const endpoint = user.role === 'Maintenance' ? '/complaints/assigned' : '/complaints/my';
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

  const createComplaint = async (complaintData: any) => {
    try {
      await api.post('/complaints', complaintData);
      await fetchComplaints();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create complaint");
      throw err;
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

  return (
    <ComplaintContext.Provider value={{
      complaints,
      loading,
      error,
      fetchComplaints,
      updateComplaintStatus,
      createComplaint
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
