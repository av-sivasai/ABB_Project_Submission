import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database, 
  LineChart, 
  Sparkles, 
  Settings,
  BrainCircuit
} from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'AI Workspace', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Dataset Hub', path: '/dataset', icon: Database },
  { name: 'Smart Analytics', path: '/analytics', icon: LineChart },
  { name: 'Insight Engine', path: '/insights', icon: Sparkles },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 h-screen border-r border-white/10 glass-panel flex flex-col hidden md:flex sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-white/10">
        <BrainCircuit className="text-purple-500 w-8 h-8 mr-3" />
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
          Adaptive AI
        </span>
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
          Enterprise Menu
        </div>
        
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-3 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group ${
                  isActive
                    ? 'text-white ai-glow bg-white/5'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-5 h-5 mr-3 relative z-10 ${isActive ? 'text-purple-400' : 'text-gray-400 group-hover:text-purple-400'}`} />
                  <span className="relative z-10 font-medium">{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-white/10">
        <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/30 p-4 rounded-xl">
          <p className="text-xs text-purple-200 mb-2">System Status</p>
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
            <span className="text-sm font-semibold text-green-400">All Systems Operational</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
