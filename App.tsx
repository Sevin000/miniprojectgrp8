
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ComplaintProvider } from './context/ComplaintContext';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { MaintenanceDashboard } from './pages/MaintenanceDashboard';
import Profile from "./pages/Profile";

const getDashboardPath = (user: any) => {
  if (!user) return '/login';
  return '/maintenance';
};

const RootRedirect: React.FC = () => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-bgMain flex items-center justify-center text-white">Loading...</div>;
  }

  if (isAuthenticated && user) {
    return <Navigate to={getDashboardPath(user)} replace />;
  }
  return <Navigate to="/login" replace />;
};

// ProtectedRoute component to handle authentication and role-based access. 
const ProtectedRoute: React.FC<{ children?: React.ReactNode; roles?: string[] }> = ({ children, roles }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-bgMain flex items-center justify-center text-white">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user?.role || '')) {
    return <Navigate to={getDashboardPath(user)} replace />;
  }

  return <Layout>{children}</Layout>;
};

// Main App component responsible for managing context providers and application routing
const App: React.FC = () => {
  return (
    <AuthProvider>
      <ComplaintProvider>
        <BrowserRouter>
          <Routes>
            {/* Make Login the default first page */}
            <Route path="/" element={<RootRedirect />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Maintenance Routes */}
            <Route path="/maintenance" element={<ProtectedRoute roles={['Maintenance']}><MaintenanceDashboard /></ProtectedRoute>} />
            <Route path="/assigned-tasks" element={<ProtectedRoute roles={['Maintenance']}><MaintenanceDashboard /></ProtectedRoute>} />


            {/* Profile Route */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* Fallback route */}
            <Route path="*" element={<RootRedirect />} />
          </Routes>
        </BrowserRouter>
      </ComplaintProvider>
    </AuthProvider>
  );
};

// Default export required by index.tsx
export default App;
