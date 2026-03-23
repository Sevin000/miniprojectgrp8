
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  ClipboardList,
  ShieldAlert,
  Wrench,
  UserCircle,
  LogOut,
  Menu,
  X,
  Bell,
  PlusCircle,
  BarChart3,
  Users
} from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 1024);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: user?.role ? `/${user.role.toLowerCase()}` : '/login' },
    { name: 'New Complaint', icon: <PlusCircle size={20} />, path: '/new-complaint', roles: ['Student'] },
    { name: 'My Complaints', icon: <ClipboardList size={20} />, path: '/my-complaints', roles: ['Student'] },
    { name: 'Assigned Tasks', icon: <Wrench size={20} />, path: '/assigned-tasks', roles: ['Maintenance'] },
    { name: 'Management', icon: <ShieldAlert size={20} />, path: '/warden-panel', roles: ['Warden'] },
    { name: 'Analytics', icon: <BarChart3 size={20} />, path: '/admin-panel', roles: ['Admin'] },
    { name: 'Users', icon: <Users size={20} />, path: '/user-management', roles: ['Admin'] },
    { name: 'Profile', icon: <UserCircle size={20} />, path: '/profile' },
  ].filter(item => !item.roles || item.roles.includes(user?.role || ''));

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-bold text-xl text-primaryAccent tracking-tight flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-lg bg-primaryAccent flex items-center justify-center">
            <span className="text-bgMain font-black">H</span>
          </div>
          {(sidebarOpen || mobileMenuOpen) && <span>HCMS</span>}
        </motion.div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300
              ${isActive
                ? 'bg-primaryAccent/10 text-primaryAccent'
                : 'text-secondary hover:text-white hover:bg-white/5'}
            `}
          >
            <span className="shrink-0">{item.icon}</span>
            {(sidebarOpen || mobileMenuOpen) && <span className="font-medium whitespace-nowrap">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-secondary hover:text-red-400 hover:bg-red-400/5 transition-all duration-300"
        >
          <LogOut size={20} className="shrink-0" />
          {(sidebarOpen || mobileMenuOpen) && <span className="font-medium">Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-bgMain text-white overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-surface border-r border-white/5 z-[60] lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 260 : 80 }}
        className="hidden lg:flex relative bg-surface border-r border-white/5 flex-col z-40 transition-all"
      >
        <SidebarContent />
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-surface/50 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                if (window.innerWidth < 1024) setMobileMenuOpen(true);
                else setSidebarOpen(!sidebarOpen);
              }}
              className="p-2 rounded-lg hover:bg-white/5 text-secondary transition-colors"
            >
              {sidebarOpen ? <X size={20} className="hidden lg:block" /> : <Menu size={20} className="hidden lg:block" />}
              <Menu size={20} className="lg:hidden" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-semibold">{user?.name}</span>
              <span className="text-xs text-secondary">{user?.role}</span>
            </div>

            <button className="relative p-2 rounded-lg hover:bg-white/5 text-secondary">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primaryAccent rounded-full border-2 border-surface"></span>
            </button>

            <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 shrink-0 flex items-center justify-center">
              {user?.profileImage ? (
                <img
                  src={`http://localhost:5000${user.profileImage}`}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-blue-500 text-white font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-bgMain scroll-smooth">
          <div className="p-4 md:p-8 max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};
