import React, { useEffect } from 'react';
import { Monitor, ShieldCheck, Unplug, X } from 'lucide-react';
import type { FrameRateOption, QualityPreset, RemoteDevice } from '../types';

interface RemoteSessionModalProps {
  device: RemoteDevice | null;
  preset: QualityPreset;
  fps: FrameRateOption;
  onMinimize: () => void;
  onDisconnect: (device: RemoteDevice) => void;
}

export const RemoteSessionModal: React.FC<RemoteSessionModalProps> = ({
  device,
  preset,
  fps,
  onMinimize,
  onDisconnect,
}) => {
  useEffect(() => {
    if (!device) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onMinimize();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [device, onMinimize]);

  if (!device) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="remote-session-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
    >
      <div className="flex w-full max-w-[780px] flex-col overflow-hidden rounded-xl border border-[#30363D] bg-[#0D1117] text-[#E6EDF3] shadow-2xl">
        {/* Session Toolbar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#21262D] bg-[#0B0E14] px-4 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.8)] shrink-0"
            />
            <h2
              id="remote-session-title"
              className="truncate text-[14px] font-semibold text-[#F0F6FC]"
            >
              {device.name}
            </h2>
            <span className="text-[12px] font-mono tabular-nums text-[#8B949E] shrink-0">
              {device.ip}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-[12px] font-mono tabular-nums text-[#8B949E]">
              {preset.label} · {fps} FPS · {device.latencyMs ?? 12} ms
            </span>
            <button
              type="button"
              onClick={() => onDisconnect(device)}
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-[#30363D] px-2.5 text-[12px] font-medium text-[#F87171] hover:bg-[#3B1D24]/60 cursor-pointer whitespace-nowrap"
            >
              <Unplug className="h-3.5 w-3.5" aria-hidden="true" />
              <span>断开连接</span>
            </button>
            <button
              type="button"
              onClick={onMinimize}
              aria-label="返回设备列表"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#8B949E] hover:bg-[#21262D] hover:text-[#F0F6FC] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Simulated Remote Desktop Canvas */}
        <div className="relative flex aspect-video w-full flex-col items-center justify-center bg-[#0F141C] p-6">
          <div className="w-full max-w-md rounded-xl border border-[#30363D] bg-[#161B22] p-5 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#60A5FA]">
              <Monitor className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-3 text-[15px] font-semibold text-[#F0F6FC]">
              已建立点对点加密桌面通道
            </p>
            <p className="mt-1 text-[13px] text-[#8B949E]">
              正在以{' '}
              <span className="font-mono tabular-nums text-[#C9D1D9]">
                {preset.resolution}
              </span>{' '}
              /{' '}
              <span className="font-mono tabular-nums text-[#C9D1D9]">
                {fps} FPS
              </span>{' '}
              串流 {device.name}
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 text-[12px] text-[#22C55E]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>WireGuard P2P 直连 · 端到端加密</span>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={onMinimize}
                className="h-8 rounded-lg bg-[#3B82F6] px-4 text-[13px] font-medium text-white hover:bg-[#2563EB] cursor-pointer whitespace-nowrap"
              >
                后台保持并返回
              </button>
              <button
                type="button"
                onClick={() => onDisconnect(device)}
                className="h-8 rounded-lg border border-[#30363D] px-4 text-[13px] font-medium text-[#C9D1D9] hover:bg-[#21262D] cursor-pointer whitespace-nowrap"
              >
                结束会话
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
