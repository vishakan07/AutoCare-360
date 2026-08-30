import React from 'react';
import { ServiceStatus, HealthStatus, ServicePriority } from '../../types';

interface StatusBadgeProps {
  status: ServiceStatus | string;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs font-medium',
    lg: 'px-3 py-1.5 text-sm font-semibold',
  }[size];

  const getStyle = (st: string) => {
    switch (st) {
      case 'COMPLETED':
      case 'APPROVED':
      case 'GOOD':
      case 'Good':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'IN SERVICE':
      case 'ASSIGNED':
      case 'QUALITY CHECK':
      case 'SENT':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'NEW':
      case 'INSPECTION':
      case 'ESTIMATE':
      case 'WAITING FOR APPROVAL':
      case 'ESTIMATE REVISION':
      case 'ATTENTION':
      case 'Attention':
      case 'Service Due':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'REJECTED':
      case 'CRITICAL':
      case 'Critical':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getDotColor = (st: string) => {
    switch (st) {
      case 'COMPLETED':
      case 'APPROVED':
      case 'GOOD':
      case 'Good':
        return 'bg-emerald-500';
      case 'IN SERVICE':
      case 'ASSIGNED':
      case 'QUALITY CHECK':
      case 'SENT':
        return 'bg-blue-500 animate-pulse';
      case 'NEW':
      case 'INSPECTION':
      case 'ESTIMATE':
      case 'WAITING FOR APPROVAL':
      case 'ESTIMATE REVISION':
      case 'ATTENTION':
      case 'Attention':
      case 'Service Due':
        return 'bg-amber-500';
      case 'REJECTED':
      case 'CRITICAL':
      case 'Critical':
        return 'bg-rose-500';
      default:
        return 'bg-slate-500';
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${getStyle(
        status
      )} ${sizeClasses} transition-colors`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${getDotColor(status)}`} />
      {status}
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: ServicePriority }> = ({ priority }) => {
  const styles = {
    Low: 'bg-slate-100 text-slate-700 border-slate-300',
    Medium: 'bg-blue-50 text-blue-700 border-blue-200',
    High: 'bg-amber-50 text-amber-800 border-amber-300',
    Urgent: 'bg-rose-50 text-rose-800 border-rose-300 font-semibold',
  }[priority] || 'bg-slate-100 text-slate-700 border-slate-300';

  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs rounded border ${styles}`}>
      {priority}
    </span>
  );
};

export const HealthStatusBadge: React.FC<{ status: HealthStatus }> = ({ status }) => {
  const styles = {
    Good: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    Attention: 'bg-amber-100 text-amber-800 border-amber-300',
    Critical: 'bg-rose-100 text-rose-800 border-rose-300 font-semibold',
    'Service Due': 'bg-orange-100 text-orange-800 border-orange-300 font-medium',
  }[status];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs rounded-full border ${styles}`}>
      {status}
    </span>
  );
};
