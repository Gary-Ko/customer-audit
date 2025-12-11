import { LucideIcon } from 'lucide-react';

export interface AuditRecord {
  id: number;
  userName: string;
  userId: string;
  region: string;
  country: string;
  salesRep: string;
  salesRepId: string;
  auditMethod: 'Manual' | 'Auto';
  status: 'Pending' | 'Approved' | 'Rejected';
  assignee: string;
  auditor: string;
  time: string;
}

export interface SidebarItemType {
  id: string;
  label: string;
  icon: LucideIcon;
  count?: number;
  isActive?: boolean;
  subItems?: SidebarSubItemType[];
  isOpen?: boolean; // For accordion state
}

export interface SidebarSubItemType {
  id: string;
  label: string;
  count?: number;
  isActive?: boolean;
}
