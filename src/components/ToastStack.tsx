import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import type { ToastMessage } from '../types';

interface ToastStackProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastStack: React.FC<ToastStackProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="通知提示"
      className="pointer-events-none fixed right-4 top-12 z-50 flex flex-col items-end gap-2"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.tone !== 'info' && toast.tone !== 'warning';
        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex max-w-[340px] items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#0F172A] shadow-lg dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#F0F6FC] dark:shadow-black/50"
          >
            {isSuccess ? (
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#16A34A] dark:text-[#22C55E]"
                aria-hidden="true"
              />
            ) : (
              <Info
                className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#3B82F6]"
                aria-hidden="true"
              />
            )}
            <span className="leading-snug">{toast.text}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="关闭提示"
              className="ml-1 flex h-5 w-5 shrink-0 items-center justify-center rounded text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#334155] dark:text-[#64748B] dark:hover:bg-[#21262D] dark:hover:text-[#E6EDF3] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
