import React from 'react';
import { calculateSLAStatus } from '../../data/initialData';
import { Clock, AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react';

interface SLABadgeProps {
  createdAt: string;
  completedAt?: string;
  showDetails?: boolean;
}

export const SLABadge: React.FC<SLABadgeProps> = ({ createdAt, completedAt, showDetails = false }) => {
  const { status, daysElapsed, hoursRemaining } = calculateSLAStatus(createdAt, completedAt);

  const config = {
    'ON TRACK': {
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      icon: CheckCircle2,
      dot: 'bg-emerald-500',
      label: 'ON TRACK',
      desc: '< 2 days (Goal: 2d)',
    },
    'AT RISK': {
      bg: 'bg-amber-50 text-amber-800 border-amber-300',
      icon: AlertTriangle,
      dot: 'bg-amber-500',
      label: 'AT RISK',
      desc: '2 - 3 days (Near SLA)',
    },
    'BREACHED': {
      bg: 'bg-rose-50 text-rose-800 border-rose-300',
      icon: AlertCircle,
      dot: 'bg-rose-500',
      label: 'BREACHED',
      desc: '> 3 days (Breached)',
    },
  }[status];

  const Icon = config.icon;

  return (
    <div className="inline-flex flex-col gap-0.5">
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full border ${config.bg}`}
      >
        <Icon className="w-3.5 h-3.5 shrink-0" />
        <span>{config.label}</span>
      </span>
      {showDetails && (
        <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
          <Clock className="w-3 h-3" />
          {daysElapsed}d elapsed {status !== 'BREACHED' && !completedAt ? `(${hoursRemaining}h left)` : ''}
        </span>
      )}
    </div>
  );
};
