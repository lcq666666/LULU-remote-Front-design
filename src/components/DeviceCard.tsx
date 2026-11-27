import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Loader2,
  MoreHorizontal,
  MoreVertical,
  Power,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type { RemoteDevice } from '../types';

interface DeviceCardProps {
  device: RemoteDevice;
  variant: 'desktop' | 'mobile';
  isConnecting: boolean;
  onEnterDesktop: (device: RemoteDevice) => void;
  onDisconnect: (device: RemoteDevice) => void;
  onToggleStatus: (deviceId: string) => void;
  onPingDevice: (deviceId: string) => void;
  onRemoveDevice: (deviceId: string) => void;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({
  device,
  variant,
  isConnecting,
  onEnterDesktop,
  onDisconnect,
  onToggleStatus,
  onPingDevice,
  onRemoveDevice,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedIp, setCopiedIp] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const handleCopyIp = async () => {
    try {
      await navigator.clipboard.writeText(device.ip);
    } catch {
      // Clipboard API may be unavailable in restricted sandboxes
    }
    setCopiedIp(true);
    setTimeout(() => {
      setCopiedIp(false);
      setMenuOpen(false);
    }, 650);
  };

  const isOnline = device.status === 'online';
  const isMobile = variant === 'mobile';

  return (
    <article
      data-testid={`device-card-${device.id}`}
      className={`group relative border border-[#E2E8F0] bg-white transition-colors duration-150 hover:border-[#CBD5E1] dark:border-[#30363D] dark:bg-[#161B22] dark:hover:border-[#4B5563] ${
        isMobile ? 'rounded-[14px] p-[18px]' : 'rounded-[10px] p-5'
      }`}
    >
      {/* Card Header: Title + Contextual Menu */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3
            className={`truncate font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F6FC] ${
              isMobile ? 'text-[18px] leading-[1.35]' : 'text-[16px] leading-[1.35]'
            }`}
          >
            {device.name}
          </h3>
        </div>

        <div ref={menuRef} className="relative shrink-0">
          <button
            type="button"
            aria-label={`更多操作：${device.name}`}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3B82F6] dark:text-[#8B949E] dark:hover:bg-[#21262D] dark:hover:text-[#F0F6FC] cursor-pointer ${
              isMobile ? 'h-8 w-8 -mr-1 -mt-1' : 'h-7 w-7 -mr-1 -mt-0.5'
            }`}
          >
            {isMobile ? (
              <MoreVertical className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <MoreHorizontal className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label={`${device.name} 操作菜单`}
              className="absolute right-0 top-full mt-1.5 w-44 rounded-lg border border-[#E2E8F0] bg-white py-1 shadow-lg dark:border-[#30363D] dark:bg-[#1C2128] dark:shadow-black/50 z-30"
            >
              <button
                type="button"
                role="menuitem"
                onClick={handleCopyIp}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] text-[#334155] hover:bg-[#F1F5F9] dark:text-[#E6EDF3] dark:hover:bg-[#262C36] cursor-pointer"
              >
                {copiedIp ? (
                  <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#64748B] dark:text-[#8B949E]" aria-hidden="true" />
                )}
                <span>{copiedIp ? '已复制 IP' : '复制 IP 地址'}</span>
              </button>

              {isOnline && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onPingDevice(device.id);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] text-[#334155] hover:bg-[#F1F5F9] dark:text-[#E6EDF3] dark:hover:bg-[#262C36] cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-[#64748B] dark:text-[#8B949E]" aria-hidden="true" />
                  <span>重新检测延迟</span>
                </button>
              )}

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onToggleStatus(device.id);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] text-[#334155] hover:bg-[#F1F5F9] dark:text-[#E6EDF3] dark:hover:bg-[#262C36] cursor-pointer"
              >
                <Power className="h-3.5 w-3.5 text-[#64748B] dark:text-[#8B949E]" aria-hidden="true" />
                <span>{isOnline ? '模拟设备离线' : '模拟设备上线'}</span>
              </button>

              <div className="my-1 h-px bg-[#E2E8F0] dark:bg-[#30363D]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onRemoveDevice(device.id);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] text-[#DC2626] hover:bg-[#FEF2F2] dark:text-[#F87171] dark:hover:bg-[#3B1D24]/60 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>移除电脑</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Status + Latency */}
      <div
        className={`flex items-center gap-2 ${
          isMobile ? 'mt-2 text-[14px]' : 'mt-1.5 text-[13px]'
        }`}
      >
        {isOnline ? (
          <>
            <span
              aria-hidden="true"
              className={`rounded-full bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.75)] shrink-0 ${
                isMobile ? 'h-2.5 w-2.5' : 'h-2 w-2'
              }`}
            />
            <span className="font-medium text-[#16A34A] dark:text-[#22C55E]">
              {device.connected ? '已连接' : '在线'}
            </span>
            <span aria-hidden="true" className="text-[#94A3B8] dark:text-[#64748B]">
              ·
            </span>
            <span className="font-mono tabular-nums text-[#475569] dark:text-[#8B949E]">
              {device.latencyMs} ms
            </span>
          </>
        ) : (
          <>
            <span
              aria-hidden="true"
              className={`rounded-full bg-[#94A3B8] dark:bg-[#64748B] shrink-0 ${
                isMobile ? 'h-2.5 w-2.5' : 'h-2 w-2'
              }`}
            />
            <span className="text-[#64748B] dark:text-[#64748B]">离线</span>
          </>
        )}
      </div>

      {/* Monospace IP Address */}
      <div
        className={`font-mono tabular-nums tracking-[0.01em] text-[#475569] dark:text-[#C9D1D9] ${
          isMobile ? 'mt-1.5 text-[15px]' : 'mt-1.5 text-[14px]'
        }`}
      >
        {device.ip}
      </div>

      {/* Action Buttons */}
      {isMobile ? (
        <div className="mt-5">
          {isOnline ? (
            <button
              type="button"
              disabled={isConnecting}
              onClick={() => onEnterDesktop(device)}
              aria-label={`进入桌面：${device.name}`}
              className="flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] text-[15px] font-medium text-white transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.99] disabled:opacity-75 dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] cursor-pointer whitespace-nowrap"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>正在连接...</span>
                </>
              ) : (
                <span>{device.connected ? '回到桌面' : '进入桌面'}</span>
              )}
            </button>
          ) : (
            <button
              type="button"
              disabled
              aria-label={`等待主机上线：${device.name}`}
              className="flex h-[44px] w-full items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F1F5F9] text-[15px] font-medium text-[#64748B] cursor-not-allowed dark:border-transparent dark:bg-[#252B36] dark:text-[#64748B] whitespace-nowrap"
            >
              等待主机上线
            </button>
          )}
        </div>
      ) : (
        <div className="mt-5">
          {isOnline ? (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={isConnecting}
                onClick={() => onEnterDesktop(device)}
                aria-label={`进入桌面：${device.name}`}
                className="flex h-[38px] items-center justify-center gap-1.5 rounded-[7px] bg-[#2563EB] px-3 text-[13px] font-medium text-white transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.99] disabled:opacity-75 dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] cursor-pointer whitespace-nowrap"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>连接中...</span>
                  </>
                ) : (
                  <span>{device.connected ? '回到桌面' : '进入桌面'}</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onDisconnect(device)}
                aria-label={`断开连接：${device.name}`}
                className="flex h-[38px] items-center justify-center rounded-[7px] border border-[#CBD5E1] bg-transparent px-3 text-[13px] font-medium text-[#334155] transition-colors duration-150 hover:border-[#94A3B8] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#E6EDF3] dark:hover:border-[#484F58] dark:hover:bg-[#21262D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] cursor-pointer whitespace-nowrap"
              >
                断开
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled
              aria-label={`进入桌面（离线不可用）：${device.name}`}
              className="flex h-[38px] w-full items-center justify-center rounded-[7px] border border-[#E2E8F0] bg-[#F1F5F9] px-3 text-[13px] font-medium text-[#94A3B8] cursor-not-allowed dark:border-[#30363D]/70 dark:bg-[#21262D]/90 dark:text-[#64748B] whitespace-nowrap"
            >
              进入桌面
            </button>
          )}
        </div>
      )}
    </article>
  );
};
