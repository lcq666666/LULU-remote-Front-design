import React, { useEffect } from 'react';
import { Check, Loader2, ShieldCheck, X } from 'lucide-react';
import type { RemoteDevice } from '../types';

interface PairPinModalProps {
  device: RemoteDevice | null;
  pin: string;
  onClose: () => void;
  onConfirmPaired: (device: RemoteDevice) => void;
}

export const PairPinModal: React.FC<PairPinModalProps> = ({
  device,
  pin,
  onClose,
  onConfirmPaired,
}) => {
  useEffect(() => {
    if (!device) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [device, onClose]);

  if (!device) return null;

  const digits = pin.padStart(4, '0').slice(0, 4).split('');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pair-pin-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[390px] rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xl dark:border-[#30363D] dark:bg-[#161B22]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="pair-pin-title"
                className="truncate text-[16px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]"
              >
                首次连接配对
              </h2>
              <p className="truncate font-mono tabular-nums text-[12px] text-[#64748B] dark:text-[#8B949E]">
                {device.name} · {device.ip}:{device.port}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭配对弹窗"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:bg-[#21262D] dark:hover:text-[#F0F6FC] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 4-Digit Monospace Divided PIN Boxes */}
        <div
          aria-label={`配对 PIN 码 ${pin}`}
          data-testid="pairing-pin-boxes"
          className="mt-6 flex items-center justify-center gap-3"
        >
          {digits.map((digit, idx) => (
            <div
              key={idx}
              className="flex h-[62px] w-[56px] items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-[#F6F8FA] font-mono tabular-nums text-[28px] font-semibold text-[#0F172A] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F0F6FC]"
            >
              {digit}
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-[13px] leading-relaxed text-[#475569] dark:text-[#C9D1D9]">
          请在被控电脑的配对弹窗中输入此 PIN 码
        </p>

        {/* Waiting Loading Indicator */}
        <div className="mt-3 flex items-center justify-center gap-2 text-[12px] text-[#64748B] dark:text-[#8B949E]">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2563EB] dark:text-[#3B82F6]" aria-hidden="true" />
          <span>等待主机确认配对…</span>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#E2E8F0] pt-4 dark:border-[#21262D]">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg border border-[#CBD5E1] px-4 text-[13px] font-medium text-[#334155] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#C9D1D9] dark:hover:bg-[#21262D] cursor-pointer whitespace-nowrap"
          >
            取消
          </button>
          <button
            type="button"
            onClick={() => onConfirmPaired(device)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-[13px] font-medium text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] cursor-pointer whitespace-nowrap"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>模拟配对成功</span>
          </button>
        </div>
      </div>
    </div>
  );
};
