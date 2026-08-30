import React from 'react';
import { ServiceStatus } from '../../types';
import { Check, Clock, AlertCircle, Wrench, ShieldCheck, FileText, Send, UserCheck } from 'lucide-react';

interface ServiceTimelineProps {
  status: ServiceStatus;
  className?: string;
}

interface StepInfo {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  statuses: ServiceStatus[];
}

export const LIFECYCLE_STEPS: StepInfo[] = [
  { id: 'NEW', label: 'Request Submitted', icon: Clock, statuses: ['NEW'] },
  { id: 'INSPECTION', label: 'Inspection', icon: FileText, statuses: ['INSPECTION'] },
  { id: 'ESTIMATE', label: 'Estimate', icon: Send, statuses: ['ESTIMATE', 'WAITING FOR APPROVAL', 'ESTIMATE REVISION'] },
  { id: 'APPROVED', label: 'Approval', icon: Check, statuses: ['APPROVED'] },
  { id: 'ASSIGNED', label: 'Technician Assigned', icon: UserCheck, statuses: ['ASSIGNED'] },
  { id: 'IN_SERVICE', label: 'Service In Progress', icon: Wrench, statuses: ['IN SERVICE'] },
  { id: 'QUALITY_CHECK', label: 'Quality Check', icon: ShieldCheck, statuses: ['QUALITY CHECK'] },
  { id: 'COMPLETED', label: 'Completed', icon: Check, statuses: ['COMPLETED'] },
];

export const ServiceTimeline: React.FC<ServiceTimelineProps> = ({ status, className = '' }) => {
  const getStepIndex = (st: ServiceStatus): number => {
    switch (st) {
      case 'NEW':
        return 0;
      case 'INSPECTION':
        return 1;
      case 'ESTIMATE':
      case 'WAITING FOR APPROVAL':
      case 'ESTIMATE REVISION':
        return 2;
      case 'APPROVED':
        return 3;
      case 'REJECTED':
        return 2; // stops at estimate / approval
      case 'ASSIGNED':
        return 4;
      case 'IN SERVICE':
        return 5;
      case 'QUALITY CHECK':
        return 6;
      case 'COMPLETED':
        return 7;
      default:
        return 0;
    }
  };

  const currentIndex = getStepIndex(status);
  const isRejected = status === 'REJECTED';

  return (
    <div className={`w-full py-4 ${className}`}>
      {isRejected ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3 text-rose-800">
          <AlertCircle className="w-6 h-6 text-rose-600 shrink-0" />
          <div>
            <div className="font-semibold">Service Estimate Rejected by Customer</div>
            <div className="text-sm text-rose-600">The customer declined the estimated quote. Work is halted.</div>
          </div>
        </div>
      ) : (
        <div className="relative">
          {/* Progress bar background */}
          <div className="hidden md:block absolute top-5 left-8 right-8 h-1 bg-slate-200 -z-0">
            <div
              className="h-full bg-blue-600 transition-all duration-500 ease-in-out"
              style={{
                width: `${(currentIndex / (LIFECYCLE_STEPS.length - 1)) * 100}%`,
              }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 relative z-10">
            {LIFECYCLE_STEPS.map((step, idx) => {
              const isPast = idx < currentIndex;
              const isCurrent = idx === currentIndex;
              const isFuture = idx > currentIndex;
              const StepIcon = step.icon;

              let circleClasses = 'bg-slate-100 text-slate-400 border-2 border-slate-300';
              let textClasses = 'text-slate-400';
              let badgeText = 'Pending';

              if (isPast) {
                circleClasses = 'bg-emerald-600 text-white border-2 border-emerald-600 shadow-sm';
                textClasses = 'text-emerald-900 font-semibold';
                badgeText = '✓ Done';
              } else if (isCurrent) {
                circleClasses = 'bg-blue-600 text-white border-2 border-blue-600 ring-4 ring-blue-100 shadow-md animate-pulse';
                textClasses = 'text-blue-900 font-bold';
                badgeText = '🔵 In Progress';
              }

              return (
                <div key={step.id} className="flex flex-col items-center text-center p-2 rounded-lg transition-all">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all ${circleClasses}`}
                  >
                    {isPast ? <Check className="w-5 h-5 stroke-[2.5]" /> : <StepIcon className="w-4 h-4" />}
                  </div>
                  <span className={`text-xs leading-tight line-clamp-2 ${textClasses}`}>{step.label}</span>
                  <span
                    className={`text-[10px] mt-1 px-1.5 py-0.5 rounded ${
                      isPast
                        ? 'bg-emerald-50 text-emerald-700'
                        : isCurrent
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-slate-400'
                    }`}
                  >
                    {badgeText}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
