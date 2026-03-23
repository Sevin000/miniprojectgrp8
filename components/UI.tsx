
import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Status, Priority } from '../types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', fullWidth, className = '', ...props }) => {
  const baseStyles = "px-5 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-primaryAccent text-bgMain hover:shadow-gold hover:scale-[1.02]",
    outline: "border border-primaryAccent text-primaryAccent hover:bg-primaryAccent/10",
    ghost: "text-secondary hover:text-white hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// Fix for error in StudentDashboard.tsx: Added CardProps to support onClick and other div attributes
// Using HTMLMotionProps to ensure compatibility with framer-motion when spreading props onto motion.div
interface CardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hover = true, ...props }) => {
  return (
    <motion.div 
      whileHover={hover ? { y: -4, backgroundColor: '#10101a' } : {}}
      className={`bg-surface border border-white/5 rounded-xl p-5 ${className} ${props.onClick ? 'cursor-pointer' : ''}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const StatusBadge: React.FC<{ status: Status }> = ({ status }) => {
  const colors: Record<Status, string> = {
    'Pending': 'bg-[#F59E0B]/10 text-[#F59E0B]',
    'Assigned': 'bg-[#8B5CF6]/10 text-[#8B5CF6]',
    'In Progress': 'bg-[#3B82F6]/10 text-[#3B82F6]',
    'Completed': 'bg-[#22C55E]/10 text-[#22C55E]',
    'Resolved': 'bg-[#10B981]/10 text-[#10B981]',
    'Rejected': 'bg-[#EF4444]/10 text-[#EF4444]'
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-semibold ${colors[status]}`}>
      {status}
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const colors: Record<Priority, string> = {
    'Low': 'text-green-400',
    'Medium': 'text-yellow-400',
    'High': 'text-orange-400',
    'Urgent': 'text-red-500'
  };

  return (
    <span className={`flex items-center gap-1.5 text-xs font-medium ${colors[priority]}`}>
      <span className={`w-1.5 h-1.5 rounded-full bg-current`}></span>
      {priority}
    </span>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string }> = ({ label, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm text-secondary mb-1.5 ml-1">{label}</label>}
      <input 
        className={`w-full bg-elevated border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primaryAccent transition-colors ${className}`}
        {...props}
      />
    </div>
  );
};

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string }> = ({ label, children, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm text-secondary mb-1.5 ml-1">{label}</label>}
      <select 
        className={`w-full bg-elevated border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primaryAccent transition-colors appearance-none ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  );
};

export const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-surface border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
      >
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-elevated/50">
          <h3 className="font-semibold text-lg text-primaryAccent">{title}</h3>
          <button onClick={onClose} className="text-secondary hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 max-h-[calc(90vh-80px)] overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export const Toast: React.FC<{ 
  message: string; 
  type: 'success' | 'error' | 'info'; 
  onClose: () => void;
  isOpen: boolean;
}> = ({ message, type, onClose, isOpen }) => {
  React.useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const colors = {
    success: 'bg-green-500/10 border-green-500/20 text-green-400',
    error: 'bg-red-500/10 border-red-500/20 text-red-500',
    info: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
  };

  const icons = {
    success: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className={`flex items-center gap-3 px-6 py-4 rounded-xl border backdrop-blur-md shadow-2xl ${colors[type]}`}
      >
        {icons[type]}
        <span className="font-medium">{message}</span>
      </motion.div>
    </div>
  );
};
