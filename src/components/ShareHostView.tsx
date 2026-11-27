import React, { useState } from 'react';
import {
  Bell,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Laptop,
  Power,
  Wrench,
} from 'lucide-react';
import { LOCAL_HOST_INFO } from '../utils/devices';

interface ShareHostViewProps {
  serviceEnabled: boolean;
  onToggleService: () => void;
  autoStartTray: boolean;
  onToggleAutoStartTray: () => void;
  pairingAlertEnabled: boolean;
  onTogglePairingAlert: () => void;
  onNotify: (text: string, tone?: 'success' | 'info' | 'warning') => void;
}

export const ShareHostView: React.FC<ShareHostViewProps> = ({
  serviceEnabled,
  onToggleService,
  autoStartTray,
  onToggleAutoStartTray,
  pairingAlertEnabled,
  onTogglePairingAlert,
  onNotify,
}) => {
  const [manageExpanded, setManageExpanded] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'lan' | 'tailscale' | null>(null);

  const handleCopyAddress = async (key: 'lan' | 'tailscale', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API may be unavailable in restricted sandboxes
    }
    setCopiedKey(key);
    onNotify('已复制电脑地址', 'success');
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1200);
  };

  return (
    <div className="max-w-[740px]">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F6FC]">
            让别人连接我
          </h1>
          <div className="mt-1.5 flex items-center gap-2 text-[13px] text-[#64748B] dark:text-[#8B949E]">
            <Laptop className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>本机主机名</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums font-medium text-[#0F172A] dark:text-[#E6EDF3]">
              {LOCAL_HOST_INFO.hostname}
            </span>
          </div>
        </div>
      </div>

      {/* Remote Service Status Card */}
      <section
        aria-label="远程服务状态"
        className="mt-5 rounded-[10px] border border-[#E2E8F0] bg-white p-5 dark:border-[#30363D] dark:bg-[#161B22]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {serviceEnabled ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.75)]"
                  />
                  <span className="text-[16px] font-semibold text-[#16A34A] dark:text-[#22C55E]">
                    远程服务已开启
                  </span>
                </>
              ) : (
                <>
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#94A3B8] dark:bg-[#64748B]"
                  />
                  <span className="text-[16px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    未开启
                  </span>
                </>
              )}
            </div>
            <p className="mt-1.5 text-[13px] text-[#64748B] dark:text-[#8B949E]">
              {serviceEnabled
                ? '受信任设备可通过下方地址发现本机并发起加密串流连接。'
                : '远程控制服务当前已暂停，点击右侧按钮一键启用本机被控端。'}
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleService}
            className={`inline-flex h-9 items-center gap-1.5 rounded-[7px] px-4 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              serviceEnabled
                ? 'border border-[#CBD5E1] bg-transparent text-[#334155] hover:border-[#94A3B8] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#E6EDF3] dark:hover:border-[#484F58] dark:hover:bg-[#21262D]'
                : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]'
            }`}
          >
            <Power className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{serviceEnabled ? '停止远程控制' : '允许远程控制'}</span>
          </button>
        </div>
      </section>

      {/* This Computer's Addresses Card */}
      <section
        aria-label="这台电脑的地址"
        className="mt-4 rounded-[10px] border border-[#E2E8F0] bg-white dark:border-[#30363D] dark:bg-[#161B22]"
      >
        <div className="border-b border-[#E2E8F0] px-5 py-3.5 dark:border-[#21262D]">
          <h2 className="text-[14px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
            这台电脑的地址
          </h2>
          <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#8B949E]">
            在主控端的「添加电脑」中输入以下任意地址即可连接（默认端口{' '}
            <span className="font-mono tabular-nums">47989</span>）
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0] dark:divide-[#21262D]">
          {/* LAN Address Row */}
          <div className="flex items-center justify-between gap-4 px-5 py-3.5">
            <div className="min-w-0">
              <p className="text-[12px] text-[#64748B] dark:text-[#8B949E]">
                局域网地址
              </p>
              <p className="mt-0.5 font-mono tabular-nums text-[15px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                {LOCAL_HOST_INFO.lanIp}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopyAddress('lan', LOCAL_HOST_INFO.lanIp)}
              aria-label={`复制局域网地址 ${LOCAL_HOST_INFO.lanIp}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-[#CBD5E1] px-3 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#94A3B8] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#E6EDF3] dark:hover:border-[#484F58] dark:hover:bg-[#21262D] cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedKey === 'lan' ? (
                <Check className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedKey === 'lan' ? '已复制' : '复制'}</span>
            </button>
          </div>

          {/* Tailscale Mesh Address Row */}
          <div className="flex items-center justify-between gap-4 px-5 py-3.5">
            <div className="min-w-0">
              <p className="text-[12px] text-[#64748B] dark:text-[#8B949E]">
                Tailscale 组网地址
              </p>
              <p className="mt-0.5 font-mono tabular-nums text-[15px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                {LOCAL_HOST_INFO.tailscaleIp}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopyAddress('tailscale', LOCAL_HOST_INFO.tailscaleIp)
              }
              aria-label={`复制 Tailscale 组网地址 ${LOCAL_HOST_INFO.tailscaleIp}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-[#CBD5E1] px-3 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#94A3B8] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#E6EDF3] dark:hover:border-[#484F58] dark:hover:bg-[#21262D] cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedKey === 'tailscale' ? (
                <Check className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedKey === 'tailscale' ? '已复制' : '复制'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Collapsible Management & Troubleshooting Section */}
      <section
        aria-label="管理与故障检查"
        className="mt-4 overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white dark:border-[#30363D] dark:bg-[#161B22]"
      >
        <button
          type="button"
          aria-expanded={manageExpanded}
          onClick={() => setManageExpanded((prev) => !prev)}
          className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#1C222B] cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Wrench
              className="h-4 w-4 text-[#64748B] dark:text-[#8B949E]"
              aria-hidden="true"
            />
            <span className="text-[14px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
              管理与故障检查
            </span>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-[#64748B] transition-transform duration-150 dark:text-[#8B949E] ${
              manageExpanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {manageExpanded && (
          <div className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] dark:divide-[#21262D] dark:border-[#21262D]">
            {/* Auto Start Switch */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div>
                <p className="text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                  开机自动启动（后台托盘）
                </p>
                <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#8B949E]">
                  系统启动后自动静默运行被控服务，随时响应远程连接
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoStartTray}
                aria-label="开机自动启动（后台托盘）"
                onClick={onToggleAutoStartTray}
                className={`relative h-[22px] w-[40px] shrink-0 rounded-full transition-colors cursor-pointer ${
                  autoStartTray
                    ? 'bg-[#2563EB] dark:bg-[#3B82F6]'
                    : 'bg-[#CBD5E1] dark:bg-[#30363D]'
                }`}
              >
                <span
                  className={`block h-[16px] w-[16px] rounded-full bg-white transition-transform ${
                    autoStartTray ? 'translate-x-[21px]' : 'translate-x-[3px]'
                  }`}
                />
              </button>
            </div>

            {/* Pairing Reminder Button */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div>
                <p className="text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                  新设备配对桌面弹窗提醒
                </p>
                <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#8B949E]">
                  {pairingAlertEnabled
                    ? '已开启：新主控端请求首次配对时自动弹出 PIN 确认框'
                    : '已静音：仅在系统托盘记录配对请求'}
                </p>
              </div>
              <button
                type="button"
                onClick={onTogglePairingAlert}
                className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-[#CBD5E1] px-3 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#94A3B8] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#E6EDF3] dark:hover:border-[#484F58] dark:hover:bg-[#21262D] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                <span>设置配对提醒</span>
              </button>
            </div>

            {/* Open Sunshine Admin Page */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div>
                <p className="text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                  Sunshine 底层串流服务控制台
                </p>
                <p className="mt-0.5 font-mono tabular-nums text-[12px] text-[#64748B] dark:text-[#8B949E]">
                  {LOCAL_HOST_INFO.sunshineUrl}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNotify(
                    `正在本地打开 Sunshine 管理页（${LOCAL_HOST_INFO.sunshineUrl}）`,
                    'info'
                  )
                }
                className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-[#CBD5E1] px-3 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#94A3B8] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#E6EDF3] dark:hover:border-[#484F58] dark:hover:bg-[#21262D] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>打开 Sunshine 管理页</span>
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
