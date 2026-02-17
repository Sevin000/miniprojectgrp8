
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, role?: Role) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('hcms_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, selectedRole?: Role) => {
    let mockUser: User;
    
    // Determine user details based on role or specific demo email
    const role = selectedRole || (
      email === 'admin@demo.com' ? 'Admin' :
      email === 'warden@demo.com' ? 'Warden' :
      email === 'staff@demo.com' ? 'Maintenance' : 'Student'
    );

    switch(role) {
      case 'Admin':
        mockUser = { id: 'admin-1', name: 'System Admin', email: 'admin@demo.com', role: 'Admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin' };
        break;
      case 'Warden':
        mockUser = { id: 'warden-1', name: 'John Warden', email: 'warden@demo.com', role: 'Warden', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=warden' };
        break;
      case 'Maintenance':
        mockUser = { id: 'staff-1', name: 'Mike Maintenance', email: 'staff@demo.com', role: 'Maintenance', skill: 'Electrical', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=staff' };
        break;
      default:
        mockUser = { 
          id: 'student-1', 
          name: 'Alex Student', 
          email: 'student@demo.com', 
          role: 'Student', 
          registerNumber: 'RA2111001',
          block: 'C-Block',
          room: '302',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student'
        };
    }

    setUser(mockUser);
    localStorage.setItem('hcms_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hcms_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
