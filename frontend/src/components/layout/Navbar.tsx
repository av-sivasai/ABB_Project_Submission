import React from 'react';
import { Bell, Search, UserCircle, Menu } from 'lucide-react';

export const Navbar = () => {
  return (
    <header className="h-16 border-b border-white/10 glass-panel flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center">
        <button className="md:hidden text-gray-400 hover:text-white mr-4">
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative hidden md:block">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search AI insights, datasets..."
            className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64 lg:w-96 transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="h-8 w-px bg-white/10 mx-2"></div>
        
        <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
          <UserCircle className="w-8 h-8 text-purple-400" />
          <span className="text-sm font-medium hidden md:block">Admin User</span>
        </button>
      </div>
    </header>
  );
};
