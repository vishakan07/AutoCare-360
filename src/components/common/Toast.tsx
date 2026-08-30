import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const config = {
          success: {
            bg: 'bg-emerald-900/95 text-white border-emerald-700',
            icon: CheckCircle2,
            iconColor: 'text-emerald-400',
          },
          error: {
            bg: 'bg-rose-900/95 text-white border-rose-700',
            icon: AlertCircle,
            iconColor: 'text-rose-400',
          },
          warning: {
            bg: 'bg-amber-900/95 text-white border-amber-700',
            icon: AlertTriangle,
            iconColor: 'text-amber-400',
          },
          info: {
            bg: 'bg-slate-900/95 text-white border-slate-700',
            icon: Info,
            iconColor: 'text-blue-400',
          },
        }[toast.type];

        const Icon = config.icon;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border shadow-xl backdrop-blur-md transition-all animate-in slide-in-from-right-4 duration-200 ${config.bg}`}
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconColor}`} />
            <div className="flex-1 text-xs">
              <p className="font-semibold text-sm leading-tight text-white mb-0.5">{toast.title}</p>
              <p className="text-slate-200 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white transition-colors p-1"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
