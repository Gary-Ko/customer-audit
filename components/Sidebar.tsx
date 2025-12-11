import React from 'react';
import { SidebarItemType } from '../types';
import { ChevronDown, ChevronRight, Layout } from 'lucide-react';

interface SidebarProps {
  items: SidebarItemType[];
}

const Sidebar: React.FC<SidebarProps> = ({ items }) => {
  return (
    <div className="w-64 bg-white h-screen flex flex-col border-r border-gray-200 sticky top-0 left-0 overflow-y-auto scrollbar-hide shrink-0 z-20 hidden md:flex">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center mr-3">
            <Layout className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-gray-800 text-lg tracking-tight">Singularity Storm</span>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-4">
        {items.map((item) => (
          <div key={item.id} className="mb-1">
            <div 
              className={`flex items-center px-6 py-3 cursor-pointer text-sm font-medium transition-colors duration-200
                ${item.isActive ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}
              `}
            >
              <item.icon className={`w-5 h-5 mr-3 ${item.isActive ? 'text-blue-600' : 'text-gray-500'}`} />
              <span className="flex-1">{item.label}</span>
              {item.subItems && (
                item.isOpen ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </div>

            {/* Sub Items */}
            {item.subItems && item.isOpen && (
              <div className="bg-gray-50/50">
                {item.subItems.map((subItem) => (
                  <div 
                    key={subItem.id} 
                    className={`flex items-center justify-between pl-14 pr-6 py-2.5 text-xs font-medium cursor-pointer transition-colors
                      ${subItem.isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-500 hover:text-gray-800'}
                    `}
                  >
                    <span>{subItem.label}</span>
                    {subItem.count !== undefined && subItem.count > 0 && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                        {subItem.count}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Sidebar Footer (Optional based on typical admin templates) */}
      <div className="p-4 border-t border-gray-100">
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
            <span className="text-xs text-gray-400">System Operational</span>
          </div>
      </div>
    </div>
  );
};

export default Sidebar;
