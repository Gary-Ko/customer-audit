import React, { useState } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { AuditRecord } from '../types';

interface AuditTableProps {
  data: AuditRecord[];
  onViewDetail: (id: number) => void;
}

const AuditTable: React.FC<AuditTableProps> = ({ data, onViewDetail }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="bg-white rounded-sm shadow-sm border border-gray-200 flex flex-col h-full">
      {/* Toolbar */}
      <div className="p-4 border-b border-gray-200 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="搜索用户名、ID"
              className="pl-10 pr-4 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-64 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors">
            搜索
          </button>
          <button className="flex items-center px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4 mr-1.5" />
            筛选
          </button>
          <label className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer select-none">
            <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300" />
            <span>仅展示自己</span>
          </label>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">序号</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用户信息</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">区域</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">国家</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">归属销售</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">审核方式</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">审核状态</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">指派人</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">审核人</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">申请时间</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((record, index) => (
              <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900">{record.userName}</span>
                    <span className="text-xs text-gray-400">ID: {record.userId}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{record.region}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{record.country}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-900">{record.salesRep}</span>
                    <span className="text-xs text-gray-400">{record.salesRepId}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                   {/* Specific badge style from screenshot for audit method */}
                   <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                     record.auditMethod === 'Manual' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                   }`}>
                     {record.auditMethod === 'Manual' ? '人工审核' : '自动审核'}
                   </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                   {/* Specific badge style from screenshot for status */}
                   <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                     record.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 
                     record.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                   }`}>
                     {record.status === 'Pending' ? '待审核' : record.status}
                   </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{record.assignee}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{record.auditor}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col text-xs text-gray-500">
                        <span>{record.time.split(' ')[0]}</span>
                        <span>{record.time.split(' ')[1]}</span>
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    onClick={() => onViewDetail(record.id)}
                    className="text-blue-600 hover:text-blue-900 font-semibold"
                  >
                    审核详情
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
        <div className="text-sm text-gray-500">
          显示 {data.length} 条数据
        </div>
        <div className="flex items-center space-x-2">
            <button className="p-1 rounded border border-gray-300 bg-white text-gray-400 hover:text-gray-600 hover:border-gray-400 disabled:opacity-50">
                <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-3 py-1 rounded border border-blue-500 bg-blue-50 text-blue-600 text-sm font-medium">
                1
            </button>
            <button className="p-1 rounded border border-gray-300 bg-white text-gray-400 hover:text-gray-600 hover:border-gray-400 disabled:opacity-50">
                <ChevronRight className="w-4 h-4" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default AuditTable;
