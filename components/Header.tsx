import React from 'react';
import { Search, Bell, Settings, Moon, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
      {/* Left: Breadcrumbs & Toggle */}
      <div className="flex items-center">
        <button onClick={onMenuClick} className="mr-4 md:hidden text-gray-500 hover:text-gray-700">
          <Menu className="w-6 h-6" />
        </button>
        <nav className="text-sm text-gray-500 flex items-center space-x-2">
          <span className="hover:text-gray-800 cursor-pointer">Singularity Storm</span>
          <span className="text-gray-300">/</span>
          <span className="hover:text-gray-800 cursor-pointer">审核任务</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">客户审核</span>
        </nav>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center space-x-4">
        {/* Global Search */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-md px-3 py-1.5 w-64 border border-transparent focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input 
            type="text" 
            placeholder="搜索 K" 
            className="bg-transparent border-none outline-none text-sm text-gray-700 w-full placeholder-gray-400"
          />
        </div>

        {/* Icons */}
        <button className="text-gray-400 hover:text-gray-600 transition-colors">
          <Moon className="w-5 h-5" />
        </button>
        
        <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <button className="text-gray-400 hover:text-gray-600 transition-colors">
          <Settings className="w-5 h-5" />
        </button>

        {/* User Avatar */}
        <div className="w-8 h-8 rounded-full bg-green-200 flex items-center justify-center text-green-700 font-medium text-xs cursor-pointer hover:ring-2 hover:ring-green-100 transition-all">
          U
        </div>
      </div>
    </header>
  );
};

export default Header;
