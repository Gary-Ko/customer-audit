import React, { useState } from 'react';
import { ArrowLeft, FileText, CheckCircle, XCircle, History, ChevronDown } from 'lucide-react';
import { AuditRecord } from '../types';

interface AuditDetailProps {
  onBack: () => void;
  record?: AuditRecord; // Optional record data to pre-fill
}

interface MaterialItem {
  id: string;
  name: string;
  status: '通过' | '拒绝' | '退回' | '待审';
  fileName: string;
  type: 'auto' | 'supp';
  // New fields for Auto materials
  issuingCountry?: string;
  docType?: string;
  docNumber?: string;
}

interface AuditLog {
  id: number;
  time: string;
  node: string;
  operator: string;
  result: string;
  remark: string;
}

// Initial Mock Data moved outside component or initialized in state
const INITIAL_MATERIALS: MaterialItem[] = [
  // Auto Materials
  { id: 'am1', name: '身份证明(正面)', status: '通过', fileName: 'id_front.jpg', type: 'auto', issuingCountry: '中国', docType: '身份证', docNumber: '110101199003078821' },
  { id: 'am2', name: '身份证明(背面)', status: '通过', fileName: 'id_back.jpg', type: 'auto', issuingCountry: '中国', docType: '身份证', docNumber: '110101199003078821' },
  { id: 'am3', name: '人脸识别', status: '通过', fileName: 'face.jpg', type: 'auto', issuingCountry: '-', docType: '人脸数据', docNumber: '-' },
  { id: 'am4', name: '活体检测', status: '通过', fileName: 'video.mp4', type: 'auto', issuingCountry: '-', docType: '视频数据', docNumber: '-' },
  { id: 'am5', name: '联网核查', status: '通过', fileName: 'check_gov.pdf', type: 'auto', issuingCountry: '中国', docType: '公安联网', docNumber: 'Verified' },
  { id: 'am6', name: '黑名单扫描', status: '通过', fileName: 'scan_clean.txt', type: 'auto', issuingCountry: 'Global', docType: 'AML DB', docNumber: 'Clean' },
  { id: 'am7', name: '设备指纹', status: '通过', fileName: 'device_fp.json', type: 'auto', issuingCountry: '-', docType: 'DeviceID', docNumber: 'b45c...99a' },
  { id: 'am8', name: 'IP风险监测', status: '待审', fileName: 'ip_score.json', type: 'auto', issuingCountry: 'US', docType: 'IP Check', docNumber: 'Score: 10' },
  // Supp Materials
  { id: 'sm1', name: '地址证明', status: '退回', fileName: 'utility_bill.pdf', type: 'supp' },
  { id: 'sm2', name: '收入证明', status: '待审', fileName: 'income_proof.pdf', type: 'supp' },
  { id: 'sm3', name: '银行流水', status: '拒绝', fileName: 'bank_statement.pdf', type: 'supp' },
  { id: 'sm4', name: '授权委托书', status: '通过', fileName: 'authorization.pdf', type: 'supp' },
  { id: 'sm5', name: '辅助证件1', status: '待审', fileName: 'other_doc1.jpg', type: 'supp' },
  { id: 'sm6', name: '辅助证件2', status: '待审', fileName: 'other_doc2.jpg', type: 'supp' },
  { id: 'sm7', name: '辅助证件3', status: '待审', fileName: 'other_doc3.jpg', type: 'supp' },
  { id: 'sm8', name: '辅助证件4', status: '待审', fileName: 'other_doc4.jpg', type: 'supp' },
];

const AuditDetail: React.FC<AuditDetailProps> = ({ onBack, record }) => {
  // Mock data matching the screenshot specifically
  const user = {
    name: "Alice Pending",
    id: "U1001",
    registerTime: "2024/11/27",
    ip: "45.1.2.3",
    phone: "+1 202 555 0101",
    email: "alice.p@example.com",
    country: "美国",
    dob: "1990-05-15"
  };

  // Mock Data for Audit Logs
  const auditLogs: AuditLog[] = [
    { id: 1, time: '2024/11/27 09:30:00', node: '用户提交', operator: 'Alice Pending', result: '提交申请', remark: '-' },
    { id: 2, time: '2024/11/27 09:30:05', node: '系统初审', operator: 'System', result: '通过', remark: '自动审核规则通过' },
    { id: 3, time: '2024/11/27 09:31:00', node: '任务分配', operator: 'System', result: '待审核', remark: '分配给 Alex.W' },
  ];

  const [auditStatus, setAuditStatus] = useState<'pass' | 'return' | 'reject'>('pass');
  const [materials] = useState<MaterialItem[]>(INITIAL_MATERIALS);
  const [activeTab, setActiveTab] = useState<'info' | 'risk' | 'preference'>('info');

  // Derive lists from state
  const autoMaterials = materials.filter(m => m.type === 'auto');
  const suppMaterials = materials.filter(m => m.type === 'supp');

  const renderMaterialCard = (item: MaterialItem) => {
    return (
      <div 
        key={item.id}
        className="border rounded p-3 transition-all relative group flex flex-col border-gray-200 bg-white hover:border-blue-300 h-full min-h-[140px]"
      >
        <div className="flex flex-col mb-2 shrink-0">
          <div className="flex justify-between items-start">
            {/* Document Name */}
            <span className="text-[12px] font-bold text-gray-800 leading-tight break-words mb-1.5">{item.name}</span>
          </div>
        </div>

        <div className="flex-1 bg-gray-100 rounded border border-gray-100 flex items-center justify-center relative overflow-hidden min-h-[80px]">
          <div className="text-gray-400 flex flex-col items-center p-2">
            {item.fileName.endsWith('.pdf') || item.fileName.endsWith('.txt') || item.fileName.endsWith('.json') ? (
               <FileText className="w-6 h-6 mb-1 opacity-50"/>
            ) : (
               <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            )}
            <span className="text-[9px] px-1 text-center break-all w-full leading-tight">{item.fileName}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Header / Breadcrumb Action */}
      <div className="flex items-center shrink-0">
        <button 
          onClick={onBack}
          className="flex items-center text-sm text-gray-500 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回客户审核列表
        </button>
      </div>

      <div className="flex flex-col xl:flex-row gap-4 h-full overflow-hidden">
        {/* Left Main Content */}
        <div className="flex-1 flex flex-col gap-4 min-w-0 overflow-y-auto pr-1 pb-6">
          
          {/* 1. Audit Operation Card */}
          <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-200 shrink-0">
            <h3 className="text-base font-medium text-gray-900 mb-6">审核操作</h3>
            
            {/* Status Radios */}
            <div className="flex items-center space-x-8 mb-6">
              <span className="text-sm font-medium text-gray-700 w-16">审核状态</span>
              <div className="flex items-center space-x-6">
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="status" 
                    checked={auditStatus === 'pass'}
                    onChange={() => setAuditStatus('pass')}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-sm text-gray-700">通过</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="status" 
                    checked={auditStatus === 'return'}
                    onChange={() => setAuditStatus('return')}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-sm text-gray-700">退回</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="status" 
                    checked={auditStatus === 'reject'}
                    onChange={() => setAuditStatus('reject')}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-sm text-gray-700">拒绝</span>
                </label>
              </div>
              <div className="flex-1 text-right">
                 <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-1.5 rounded text-sm font-medium transition-colors">
                  提交
                </button>
              </div>
            </div>

            {/* Remarks */}
            <div className="flex items-start space-x-8">
               <span className="text-sm font-medium text-gray-700 w-16 mt-2">备注</span>
               <textarea 
                className="flex-1 min-h-[80px] border border-gray-300 rounded p-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none placeholder-gray-400"
                placeholder={auditStatus === 'return' ? "请选择需要退回的材料并填写原因..." : "请填写审核备注..."}
               ></textarea>
            </div>
          </div>

          {/* 2. Current Audit Content Box */}
          <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-200 shrink-0">
             <h3 className="text-base font-medium text-gray-900 mb-4">当前审核内容</h3>
             <div className="flex flex-col xl:flex-row gap-6">
                {/* Automatic Audit Materials */}
                <div className="flex-1 flex flex-col min-w-0 h-[400px]">
                  <div className="flex items-center justify-between mb-4 shrink-0">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <h3 className="text-sm font-bold text-gray-900">自动审核材料</h3>
                    </div>
                  </div>

                  {/* Summary Information Block for Auto Materials */}
                  <div className="bg-blue-50 border border-blue-100 rounded px-3 py-2 mb-3 shrink-0 flex items-center justify-between text-xs">
                     <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-1 md:space-y-0">
                        <div>
                           <span className="text-gray-500 mr-1">证件签发国:</span>
                           <span className="text-gray-900 font-semibold">中国</span>
                        </div>
                        <div>
                           <span className="text-gray-500 mr-1">证件类型:</span>
                           <span className="text-gray-900 font-semibold">身份证</span>
                        </div>
                        <div>
                           <span className="text-gray-500 mr-1">证件号:</span>
                           <span className="text-gray-900 font-semibold">110101199003078821</span>
                        </div>
                     </div>
                  </div>

                  <div className="overflow-y-auto pr-2 flex-1">
                    <div className="grid grid-cols-2 gap-3">
                      {autoMaterials.map(renderMaterialCard)}
                    </div>
                  </div>
                </div>

                {/* Vertical Divider for large screens */}
                <div className="hidden xl:block w-px bg-gray-100 mx-2"></div>

                {/* Supplementary Materials */}
                <div className="flex-1 flex flex-col min-w-0 h-[400px]">
                  <div className="flex items-center justify-between mb-4 shrink-0">
                     <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-purple-600" />
                        <h3 className="text-sm font-bold text-gray-900">补充材料</h3>
                     </div>
                  </div>
                  
                  {/* Spacer to align grid start with auto materials below the info block (optional, but keeps alignment clean if desired, or let it fill) */}
                   <div className="mb-3 shrink-0 h-[38px] hidden md:block"></div> {/* Height roughly matches the info block */}

                  <div className="overflow-y-auto pr-2 flex-1">
                    <div className="grid grid-cols-2 gap-3">
                       {suppMaterials.map(renderMaterialCard)}
                    </div>
                  </div>
                </div>
             </div>
          </div>

          {/* 3. Related Information Section */}
          <div className="bg-white rounded-sm shadow-sm border border-gray-200 flex-1 flex flex-col min-h-[400px]">
            {/* Header */}
            <div className="px-6 pt-6 pb-2">
               <h3 className="text-base font-medium text-gray-900">相关信息</h3>
            </div>

            {/* Tabs */}
            <div className="flex items-center px-6 border-b border-gray-200 mt-2">
              <button 
                onClick={() => setActiveTab('info')}
                className={`py-3 px-2 text-sm font-medium mr-8 border-b-2 transition-colors ${activeTab === 'info' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                个人信息
              </button>
              <button 
                onClick={() => setActiveTab('risk')}
                className={`py-3 px-2 text-sm font-medium mr-8 border-b-2 transition-colors ${activeTab === 'risk' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                风险评估
              </button>
              <button 
                onClick={() => setActiveTab('preference')}
                className={`py-3 px-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'preference' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                交易偏好
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'info' && (
                <div className="space-y-6">
                  <div className="flex items-center border-l-4 border-blue-600 pl-3">
                    <h4 className="text-sm font-bold text-gray-900">用户填写信息</h4>
                  </div>
                  <div className="bg-gray-50 p-6 rounded border border-gray-100 grid grid-cols-2 gap-y-6 gap-x-12">
                     <div>
                        <label className="block text-xs text-gray-500 mb-1">姓名</label>
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                     </div>
                     <div>
                        <label className="block text-xs text-gray-500 mb-1">国家/地区</label>
                        <div className="text-sm font-medium text-gray-900">{user.country}</div>
                     </div>
                     <div>
                        <label className="block text-xs text-gray-500 mb-1">出生日期</label>
                        <div className="text-sm font-medium text-gray-900">{user.dob}</div>
                     </div>
                     <div>
                        <label className="block text-xs text-gray-500 mb-1">邮箱</label>
                        <div className="text-sm font-medium text-gray-900">{user.email}</div>
                     </div>
                  </div>
                </div>
              )}

              {activeTab === 'risk' && (
                <div className="space-y-6">
                  {/* Assessment Result Header */}
                  <div className="bg-gray-50 p-4 rounded border border-gray-100 flex items-center justify-between">
                     <div className="flex items-center space-x-2">
                       <div className="w-1 h-4 bg-blue-600 rounded-full"></div>
                       <h4 className="text-sm font-bold text-gray-900">本次评估结果</h4>
                     </div>
                     <div className="flex items-center space-x-6 text-sm">
                       <span className="text-gray-500">提交时间: <span className="text-gray-900">2024/11/22 18:30</span></span>
                       <span className="text-gray-500">得分: <span className="text-gray-900 font-bold text-lg">55</span></span>
                       <span className="text-gray-500">结果: <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-xs">未通过</span></span>
                     </div>
                  </div>

                  {/* Modules */}
                  <div className="border border-gray-200 rounded">
                    <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <span className="bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded">Module 1</span>
                        <span className="text-sm font-medium text-gray-900">模块 1: 财务状况</span>
                      </div>
                      <span className="text-xs text-gray-500">2 题</span>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded">
                    <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <span className="bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded">Module 2</span>
                        <span className="text-sm font-medium text-gray-900">模块 2: 投资经验</span>
                      </div>
                      <span className="text-xs text-gray-500">3 题</span>
                    </div>
                    
                    {/* Questions */}
                    <div className="divide-y divide-gray-100">
                      <div className="p-4 flex justify-between items-start">
                         <div className="flex space-x-3">
                           <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold shrink-0">1</div>
                           <div>
                              <div className="text-sm text-gray-800 font-medium">您的投资经验是多少年? <span className="text-gray-400 font-normal ml-1">[单选]</span></div>
                              <div className="text-sm text-gray-600 mt-1">用户回答: <span className="font-medium text-gray-900">无经验</span></div>
                           </div>
                         </div>
                         <div className="text-right">
                           <div className="flex items-center text-red-500 text-sm font-medium justify-end">
                             <XCircle className="w-4 h-4 mr-1"/> 错误
                           </div>
                           <div className="text-xs text-gray-400 mt-0.5">0分</div>
                         </div>
                      </div>

                      <div className="p-4 flex justify-between items-start">
                         <div className="flex space-x-3">
                           <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold shrink-0">2</div>
                           <div>
                              <div className="text-sm text-gray-800 font-medium">您是否了解衍生品交易风险? <span className="text-gray-400 font-normal ml-1">[单选]</span></div>
                              <div className="text-sm text-gray-600 mt-1">用户回答: <span className="font-medium text-gray-900">不了解</span></div>
                           </div>
                         </div>
                         <div className="text-right">
                           <div className="flex items-center text-red-500 text-sm font-medium justify-end">
                             <XCircle className="w-4 h-4 mr-1"/> 错误
                           </div>
                           <div className="text-xs text-gray-400 mt-0.5">0分</div>
                         </div>
                      </div>

                      <div className="p-4 flex justify-between items-start">
                         <div className="flex space-x-3">
                           <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold shrink-0">3</div>
                           <div>
                              <div className="text-sm text-gray-800 font-medium">您过去一年交易频率如何? <span className="text-gray-400 font-normal ml-1">[单选]</span></div>
                              <div className="text-sm text-gray-600 mt-1">用户回答: <span className="font-medium text-gray-900">从不交易</span></div>
                           </div>
                         </div>
                         <div className="text-right">
                           <div className="flex items-center text-green-500 text-sm font-medium justify-end">
                             <CheckCircle className="w-4 h-4 mr-1"/> 正确
                           </div>
                           <div className="text-xs text-gray-400 mt-0.5">10分</div>
                         </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* History Link */}
                  <div className="bg-gray-50 p-3 rounded flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors">
                     <div className="flex items-center text-sm text-gray-600">
                       <History className="w-4 h-4 mr-2"/>
                       查看历史答题记录
                     </div>
                     <ChevronDown className="w-4 h-4 text-gray-400"/>
                  </div>
                </div>
              )}

              {activeTab === 'preference' && (
                 <div className="space-y-8">
                    {/* Application Settings */}
                    <div>
                      <div className="flex items-center border-l-4 border-blue-600 pl-3 mb-4">
                        <h4 className="text-sm font-bold text-gray-900">本次申请账户设置</h4>
                      </div>
                      <div className="bg-gray-50 p-6 rounded border border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-6">
                         <div>
                            <label className="block text-xs text-gray-500 mb-1">交易平台</label>
                            <div className="text-sm font-medium text-gray-900">MT4</div>
                         </div>
                         <div>
                            <label className="block text-xs text-gray-500 mb-1">账户类型</label>
                            <div className="text-sm font-medium text-gray-900">标准账户</div>
                         </div>
                         <div>
                            <label className="block text-xs text-gray-500 mb-1">账户货币</label>
                            <div className="text-sm font-medium text-gray-900">USD</div>
                         </div>
                         <div className="hidden md:block"></div> {/* Spacer */}
                         
                         <div>
                            <label className="block text-xs text-gray-500 mb-1">杠杆比例</label>
                            <div className="text-sm font-medium text-gray-900">1:100</div>
                         </div>
                         <div>
                            <label className="block text-xs text-gray-500 mb-1">服务器</label>
                            <div className="text-sm font-medium text-gray-900">Live-Server-01</div>
                         </div>
                         <div>
                            <label className="block text-xs text-gray-500 mb-1">账户属性</label>
                            <div className="text-sm font-medium text-gray-900">真实账户</div>
                         </div>
                      </div>
                    </div>

                    {/* Existing Accounts */}
                    <div>
                      <div className="flex items-center mb-4 text-blue-600 space-x-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                        <h4 className="text-sm font-bold text-gray-900">已有账号信息</h4>
                      </div>
                      <div className="border border-gray-200 rounded overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">账号</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">平台</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">服务器</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">账户属性</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">杠杆</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">余额</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            <tr>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">88001122</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">MT4</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Live-Server-01</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">真实账户</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1:100</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">1,020.50 USD</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 border border-green-200 rounded">正常</span>
                              </td>
                            </tr>
                            <tr>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">66003344</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">MT5</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Live-Server-02</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">真实账户</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1:500</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">0.00 USD</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-400 border border-gray-200 rounded">不可用</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                 </div>
              )}
            </div>
          </div>

          {/* 4. Audit Records Box */}
          <div className="bg-white rounded-sm shadow-sm border border-gray-200 shrink-0">
             <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-base font-medium text-gray-900">审核记录</h3>
             </div>
             <div className="p-0 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                   <thead className="bg-gray-50">
                      <tr>
                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">时间</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">节点</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作人</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">结果</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">备注</th>
                      </tr>
                   </thead>
                   <tbody className="bg-white divide-y divide-gray-200">
                      {auditLogs.map((log) => (
                         <tr key={log.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.time}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.node}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{log.operator}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                               <span className={`px-2 py-0.5 text-xs font-medium rounded
                                  ${log.result === '通过' ? 'bg-green-100 text-green-700' : 
                                    log.result === '待审核' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'}
                               `}>
                                  {log.result}
                               </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">{log.remark}</td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>

        </div>

        {/* Right Sidebar - Info (Kept existing, maybe slightly redundant with new tabs but requested to keep sticky layout typically) */}
        <div className="w-full xl:w-80 flex-shrink-0">
          <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-200 sticky top-6">
            <h3 className="text-sm font-medium text-gray-900 mb-6">个人信息</h3>
            
            <div className="flex items-start mb-6 pb-6 border-b border-gray-100">
              <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-lg mr-3">
                A
              </div>
              <div>
                <div className="font-bold text-gray-900">{user.name}</div>
                <div className="text-xs text-gray-400 mt-1">账户ID: {user.id}</div>
              </div>
            </div>

            {/* System Info */}
            <div className="mb-6 pb-6 border-b border-gray-100">
               <h4 className="text-xs font-semibold text-gray-900 mb-4">系统信息</h4>
               <div className="space-y-3">
                 <div className="flex justify-between text-xs">
                   <span className="text-gray-500">注册时间 :</span>
                   <span className="text-gray-900 font-medium">{user.registerTime}</span>
                 </div>
                 <div className="flex justify-between text-xs">
                   <span className="text-gray-500">操作IP :</span>
                   <span className="text-gray-900 font-medium">{user.ip}</span>
                 </div>
               </div>
            </div>

            {/* Basic Details */}
            <div>
               <h4 className="text-xs font-semibold text-gray-900 mb-4">基础详情</h4>
               <div className="space-y-3">
                 <div className="flex justify-between text-xs">
                   <span className="text-gray-500">手机号 :</span>
                   <span className="text-gray-900 font-medium">{user.phone}</span>
                 </div>
                 <div className="flex justify-between text-xs">
                   <span className="text-gray-500">邮箱 :</span>
                   <span className="text-gray-900 font-medium">{user.email}</span>
                 </div>
                 <div className="flex justify-between text-xs">
                   <span className="text-gray-500">国家/地区 :</span>
                   <span className="text-gray-900 font-medium">{user.country}</span>
                 </div>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditDetail;