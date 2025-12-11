import { 
  LayoutDashboard, 
  ClipboardCheck
} from 'lucide-react';
import { AuditRecord, SidebarItemType } from './types';

export const MOCK_AUDIT_DATA: AuditRecord[] = [
  {
    id: 1,
    userName: "Alice Pending",
    userId: "U1001",
    region: "美洲", // Americas
    country: "美国", // USA
    salesRep: "David Wilson",
    salesRepId: "S005",
    auditMethod: "Manual",
    status: "Pending",
    assignee: "Alex.W",
    auditor: "-",
    time: "2024/11/27 09:30:00"
  },
  {
    id: 2,
    userName: "Bob Almost-Done",
    userId: "U1002",
    region: "欧洲", // Europe
    country: "英国", // UK
    salesRep: "Sarah Lee",
    salesRepId: "S008",
    auditMethod: "Manual",
    status: "Pending",
    assignee: "Sarah.L",
    auditor: "-",
    time: "2024/11/26 14:15:00"
  }
];

// NOTE: The request specifically asked to change "KYC Audit" to "Client Audit" (客户审核)
export const SIDEBAR_MENU_ITEMS: SidebarItemType[] = [
  { id: 'overview', label: '总览', icon: LayoutDashboard },
  { 
    id: 'audit', 
    label: '审核任务', 
    icon: ClipboardCheck, 
    isOpen: true,
    subItems: [
      { id: 'client-audit', label: '客户审核', count: 2, isActive: true }, 
    ]
  },
];