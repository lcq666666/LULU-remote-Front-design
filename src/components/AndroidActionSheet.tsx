import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  HelpCircle,
  Pencil,
  Trash2,
  Unplug,
  Wrench,
} from 'lucide-react';
import type { RemoteDevice } from '../types';

interface AndroidActionSheetProps {
  device: RemoteDevice | null;
  onClose: () => void;
  onEdit: (device: RemoteDevice) => void;
  onDisconnect: (device: RemoteDevice) => void;
  onDelete: (deviceId: string) => void;
  onGoToSettings: () => void;
}

export const AndroidActionSheet: React.FC<AndroidActionSheetProps> = ({
  device,
  onClose,
  onEdit,
  onDisconnect,
  onDelete,
  onGoToSettings,
}) => {
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    setShowHelp(false);
  }, [device?.id]);

  useEffect(() => {
    if (!device) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [device, onClose]);

  if (!device) return null;

  const isOnline = device.status === 'online';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${device.name} 操作抽屉`}
      data-testid="android-bottom-sheet"
      className="absolute inset-0 z-40 flex flex-col justify-end bg-black/55 backdrop-blur-[1px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="rounded-t-[20px] border-t border-[#E2E8F0] bg-white px-4 pb-5 pt-2.5 shadow-2xl dark:border-[#30363D] dark:bg-[#161B22]">
        {/* Drag Handle */}
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-1 w-9 rounded-full bg-[#CBD5E1] dark:bg-[#30363D]"
        />

        {showHelp ? (
          <div>
            <div className="flex items-center gap-2 pb-3 border-b border-[#E2E8F0] dark:border-[#21262D]">
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                aria-label="返回操作菜单"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#F1F5F9] dark:text-[#8B949E] dark:hover:bg-[#21262D] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <h3 className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                连接遇到问题
              </h3>
            </div>

            <div className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#475569] dark:text-[#C9D1D9]">
              <p>
                1. 确认 <span className="font-medium">{device.name}</span>{' '}
                已开启「允许远程控制」且 Sunshine 服务正常运行。
              </p>
              <p>
                2. 检查地址{' '}
                <span className="font-mono tabular-nums text-[#0F172A] dark:text-[#F0F6FC]">
                  {device.ip}:{device.port}
                </span>{' '}
                与本机处于同一局域网或 Tailscale 组网内。
              </p>
              <p>3. 若仍无法连通，可在连接设置中运行一键网络连通性检测。</p>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToSettings();
                }}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] text-[14px] font-medium text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] cursor-pointer"
              >
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>前往连接设置检测</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-full items-center justify-center rounded-full text-[14px] font-medium text-[#64748B] hover:bg-[#F1F5F9] dark:text-[#94A3B8] dark:hover:bg-[#21262D] cursor-pointer"
              >
                关闭
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Device Summary Header */}
            <div className="border-b border-[#E2E8F0] pb-3 dark:border-[#21262D]">
              <h3 className="truncate text-[15px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                {device.name}
              </h3>
              <p className="mt-0.5 font-mono tabular-nums text-[12px] text-[#64748B] dark:text-[#8B949E]">
                {device.ip}:{device.port}
              </p>
            </div>

            {/* Action List */}
            <div className="mt-2 space-y-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit(device);
                }}
                className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[14px] font-medium text-[#0F172A] transition-colors hover:bg-[#F1F5F9] dark:text-[#E6EDF3] dark:hover:bg-[#21262D] cursor-pointer"
              >
                <Pencil className="h-4 w-4 text-[#64748B] dark:text-[#8B949E]" aria-hidden="true" />
                <span>编辑</span>
              </button>

              <button
                type="button"
                disabled={!isOnline}
                onClick={() => {
                  onDisconnect(device);
                  onClose();
                }}
                className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[14px] font-medium text-[#0F172A] transition-colors hover:bg-[#F1F5F9] disabled:opacity-45 disabled:cursor-not-allowed dark:text-[#E6EDF3] dark:hover:bg-[#21262D] cursor-pointer"
              >
                <Unplug className="h-4 w-4 text-[#64748B] dark:text-[#8B949E]" aria-hidden="true" />
                <span>断开连接</span>
              </button>

              <button
                type="button"
                onClick={() => setShowHelp(true)}
                className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[14px] font-medium text-[#0F172A] transition-colors hover:bg-[#F1F5F9] dark:text-[#E6EDF3] dark:hover:bg-[#21262D] cursor-pointer"
              >
                <HelpCircle className="h-4 w-4 text-[#64748B] dark:text-[#8B949E]" aria-hidden="true" />
                <span>连接遇到问题</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onDelete(device.id);
                  onClose();
                }}
                className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[14px] font-medium text-[#DC2626] transition-colors hover:bg-[#FEF2F2] dark:text-[#F87171] dark:hover:bg-[#3B1D24]/60 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>删除</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-2.5 flex h-11 w-full items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F6F8FA] text-[14px] font-medium text-[#475569] transition-colors hover:bg-[#E2E8F0]/70 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#C9D1D9] dark:hover:bg-[#21262D] cursor-pointer"
            >
              取消
            </button>
          </>
        )}
      </div>
    </div>
  );
};
