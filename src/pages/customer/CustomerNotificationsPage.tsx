import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NotificationItem } from '../../types';
import {
  Bell,
  Mail,
  CheckCircle2,
  FileText,
  Clock,
  Check,
  X,
  Send,
  Eye,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CustomerNotificationsPage: React.FC = () => {
  const {
    notifications,
    activeCustomerId,
    markNotificationAsRead,
    markAllNotificationsAsRead,
  } = useApp();
  const navigate = useNavigate();

  const [selectedEmail, setSelectedEmail] = useState<NotificationItem | null>(null);

  const myNotifications = notifications.filter((n) => n.customerId === activeCustomerId);

  const getIcon = (type: string) => {
    switch (type) {
      case 'SERVICE_COMPLETED':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'ESTIMATE_READY':
        return <FileText className="w-5 h-5 text-amber-600" />;
      default:
        return <Clock className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Bell className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Notifications & Dispatch</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Automated service completion alerts, estimate dispatches, and simulated customer email receipts.
          </p>
        </div>

        {myNotifications.some((n) => !n.read) && (
          <button
            onClick={() => markAllNotificationsAsRead(activeCustomerId)}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Notifications List */}
      {myNotifications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No Notifications</h3>
          <p className="text-xs text-slate-500 mt-1">You are all caught up on vehicle alerts.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {myNotifications.map((notif) => {
            return (
              <div
                key={notif.id}
                onClick={() => {
                  if (!notif.read) markNotificationAsRead(notif.id);
                  if (notif.emailPreview) setSelectedEmail(notif);
                }}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  notif.read
                    ? 'bg-white border-slate-200 hover:border-slate-300'
                    : 'bg-blue-50/40 border-blue-200 ring-1 ring-blue-100 shadow-xs'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 shrink-0 shadow-2xs">
                    {getIcon(notif.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{notif.title}</h3>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                      )}
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {notif.serviceRequestId}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                    <span className="text-[10.5px] text-slate-400 mt-2 block">
                      {new Date(notif.date).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  {notif.emailPreview && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedEmail(notif);
                      }}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-2xs"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>View Email</span>
                    </button>
                  )}

                  {notif.type === 'ESTIMATE_READY' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/customer/estimate/${notif.serviceRequestId}`);
                      }}
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Review</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Simulated Email Preview Modal */}
      {selectedEmail && selectedEmail.emailPreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Simulated Email Notification</h3>
                  <p className="text-[11px] text-slate-400">Automated transactional dispatch from AutoCare 360</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedEmail(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Email Meta */}
            <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
              <div>
                <span className="text-slate-400 font-semibold">To: </span>
                <span className="font-mono text-slate-800">{selectedEmail.emailPreview.to}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold">From: </span>
                <span className="font-mono text-slate-800">notifications@autocare360.com</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold">Subject: </span>
                <span className="font-bold text-slate-900">{selectedEmail.emailPreview.subject}</span>
              </div>
            </div>

            {/* Email Body */}
            <div className="mt-4 p-5 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 whitespace-pre-line leading-relaxed font-sans shadow-inner">
              {selectedEmail.emailPreview.body}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setSelectedEmail(null)}
                className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                Close Email View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
