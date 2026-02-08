'use client';

import { useApp } from '@/context/AppContext';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const colors = {
  success: 'border-l-green-500 bg-green-500/10',
  error: 'border-l-red-500 bg-red-500/10',
  info: 'border-l-indigo-500 bg-indigo-500/10',
  warning: 'border-l-amber-500 bg-amber-500/10',
};

const iconColors = {
  success: 'text-green-500',
  error: 'text-red-500',
  info: 'text-indigo-500',
  warning: 'text-amber-500',
};

export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        return (
          <div
            key={toast.id}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-lg border-l-4
              backdrop-blur-md shadow-lg animate-slide-in-right
              ${colors[toast.type]}
            `}
            style={{ minWidth: '300px' }}
          >
            <Icon className={`w-5 h-5 ${iconColors[toast.type]}`} />
            <span className="flex-1 text-sm text-white">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
