import React from 'react';

export const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 ${className}`}>
    {children}
  </div>
);

export const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }) => {
  const base = "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-[#111B30] text-white hover:bg-gray-800 focus:ring-[#111B30]",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-500",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 focus:ring-red-500"
  };
  
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Badge = ({ children, color = 'gray' }: { children: React.ReactNode; color?: 'gray' | 'green' | 'blue' | 'yellow' }) => {
  const colors = {
    gray: "bg-gray-100 text-gray-800",
    green: "bg-green-100 text-green-800",
    blue: "bg-blue-100 text-blue-800",
    yellow: "bg-yellow-100 text-yellow-800",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}>
      {children}
    </span>
  );
};

import { NavLink } from 'react-router';
import { useAuthStore } from '../../features/auth/store';

export const Sidebar = () => {
  const { logout, activeOrganization } = useAuthStore();
  
  return (
    <div className="w-64 bg-[#111B30] min-h-screen text-white flex flex-col">
      <div className="p-6">
        <h2 className="text-xl font-bold tracking-tight">The HemmingWay</h2>
        {activeOrganization && (
          <p className="text-sm text-gray-400 mt-1">{activeOrganization.name}</p>
        )}
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        <NavLink 
          to="/dashboard/projects" 
          className={({ isActive }) => 
            `block px-4 py-2.5 rounded-lg transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`
          }
        >
          Projects
        </NavLink>
      </nav>
      
      <div className="p-4 border-t border-white/10">
        <button 
          onClick={logout}
          className="w-full px-4 py-2 text-left text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};
