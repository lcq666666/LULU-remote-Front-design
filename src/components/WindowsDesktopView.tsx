import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Minus,
  Monitor,
  Moon,
  Plus,
  RotateCcw,
  Settings,
  Share2,
  Square,
  Sun,
  X,
} from 'lucide-react';
import type {
  DesktopNavTab,
  FrameRateOption,
  QualityPresetId,
  RemoteDevice,
  ThemeMode,
} from '../types';
import { FRAME_RATE_OPTIONS, QUALITY_PRESETS } from '../utils/devices';
import { DeviceCard } from './DeviceCard';
import { LuluLogo } from './LuluLogo';

interface WindowsDesktopViewProps {
  devices: RemoteDevice[];
  activeTab: DesktopNavTab;
  onTabChange: (tab: DesktopNavTab) => void;
  qualityPreset: QualityPresetId;
  onQualityPresetChange: (preset: QualityPresetId) => void;
  fps: FrameRateOption;
  onFpsChange: (fps: FrameRateOption) => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  connectingId: string | null;
  onOpenAddModal: () => void;
  onEnterDesktop: (device: RemoteDevice) => void;
  onDisconnect: (device: RemoteDevice) => void;
  onToggleStatus: (deviceId: string) => void;
  onPingDevice: (deviceId: string) => void;
  onRemoveDevice: (deviceId: string) => void;
  onRestoreDemoDevices: () => void;
}

export const WindowsDesktopView: React.FC<WindowsDesktopViewProps> = ({
  devices,
  activeTab,
  onTabChange,
  qualityPreset,
  onQualityPresetChange,
  fps,
  onFpsChange,
  theme,
  onThemeChange,
  connectingId,
  onOpenAddModal,
  onEnterDesktop,
  onDisconnect,
  onToggleStatus,
  onPingDevice,
  onRemoveDevice,
  onRestoreDemoDevices,
}) => {
  const [fpsDropdownOpen, setFpsDropdownOpen] = useState(false);
  const [windowNotice, setWindowNotice] = useState<string | null>(null);
  const [allowIncoming, setAllowIncoming] = useState(true);
  const [hardwareDecode, setHardwareDecode] = useState(true);
  const [copiedLocalIp, setCopiedLocalIp] = useState(false);
  const fpsDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fpsDropdownOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        fpsDropdownRef.current &&
        !fpsDropdownRef.current.contains(event.target as Node)
      ) {
        setFpsDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFpsDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [fpsDropdownOpen]);

  const showBriefNotice = (message: string) => {
    setWindowNotice(message);
    window.setTimeout(() => {
      setWindowNotice((current) => (current === message ? null : current));
    }, 1800);
  };

  const handleCopyLocalIp = async () => {
    try {
      await navigator.clipboard.writeText('100.64.8.12');
    } catch {
      // Ignore clipboard restriction
    }
    setCopiedLocalIp(true);
    window.setTimeout(() => setCopiedLocalIp(false), 1200);
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col overflow-hidden bg-[#F6F8FA] text-[#0F172A] dark:bg-[#0D1117] dark:text-[#E6EDF3]">
      {/* Windows Minimal Titlebar */}
      <div className="flex h-[38px] shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-[#FFFFFF] pl-3.5 pr-0.5 select-none dark:border-[#1B2028] dark:bg-[#0B0E14]">
        <div className="flex items-center gap-2">
          <LuluLogo size={18} />
          <span className="text-[13px] font-medium tracking-[0.01em] text-[#0F172A] dark:text-[#E6EDF3]">
            LULU 远程
          </span>
        </div>

        <div className="flex items-center">
          {windowNotice && (
            <span className="mr-3 text-[11px] text-[#64748B] dark:text-[#8B949E]">
              {windowNotice}
            </span>
          )}
          <button
            type="button"
            aria-label="最小化窗口"
            onClick={() => showBriefNotice('已最小化至系统托盘（原型演示）')}
            className="flex h-[32px] w-[40px] items-center justify-center rounded-sm text-[#64748B] transition-colors hover:bg-[#E2E8F0]/70 hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:bg-[#1C222D] dark:hover:text-[#F0F6FC] cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="最大化窗口"
            onClick={() => showBriefNotice('已切换窗口全屏比例（原型演示）')}
            className="flex h-[32px] w-[40px] items-center justify-center rounded-sm text-[#64748B] transition-colors hover:bg-[#E2E8F0]/70 hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:bg-[#1C222D] dark:hover:text-[#F0F6FC] cursor-pointer"
          >
            <Square className="h-3 w-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="关闭窗口"
            onClick={() => showBriefNotice('窗口保持在预览模式中')}
            className="flex h-[32px] w-[40px] items-center justify-center rounded-sm text-[#64748B] transition-colors hover:bg-[#E81123] hover:text-white dark:text-[#8B949E] dark:hover:bg-[#E81123] dark:hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Split: Fixed 220px Sidebar + Scrollable Workspace */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <aside
          aria-label="主导航栏"
          className="flex w-[220px] shrink-0 flex-col justify-between border-r border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-3 select-none dark:border-[#1B2028] dark:bg-[#0B0E14]"
        >
          <nav className="space-y-1">
            <button
              type="button"
              onClick={() => onTabChange('connect')}
              aria-current={activeTab === 'connect' ? 'page' : undefined}
              className={`relative flex h-[40px] w-full items-center gap-3 rounded-lg px-3.5 text-[14px] transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'connect'
                  ? 'bg-[#EFF6FF] font-medium text-[#2563EB] dark:bg-[#191F2A] dark:text-[#F0F6FC]'
                  : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#141922] dark:hover:text-[#E6EDF3]'
              }`}
            >
              {activeTab === 'connect' && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-[18px] w-[3px] -translate-y-1/2 rounded-r-full bg-[#2563EB] dark:bg-[#3B82F6]"
                />
              )}
              <Monitor className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              <span>连接电脑</span>
            </button>

            <button
              type="button"
              onClick={() => onTabChange('share')}
              aria-current={activeTab === 'share' ? 'page' : undefined}
              className={`relative flex h-[40px] w-full items-center gap-3 rounded-lg px-3.5 text-[14px] transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'share'
                  ? 'bg-[#EFF6FF] font-medium text-[#2563EB] dark:bg-[#191F2A] dark:text-[#F0F6FC]'
                  : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#141922] dark:hover:text-[#E6EDF3]'
              }`}
            >
              {activeTab === 'share' && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-[18px] w-[3px] -translate-y-1/2 rounded-r-full bg-[#2563EB] dark:bg-[#3B82F6]"
                />
              )}
              <Share2 className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              <span>让别人连接我</span>
            </button>
          </nav>

          {/* Bottom Sidebar Footer */}
          <div className="border-t border-[#E2E8F0] pt-3 dark:border-[#1E242C]">
            <button
              type="button"
              onClick={() => onTabChange('settings')}
              aria-current={activeTab === 'settings' ? 'page' : undefined}
              className={`relative flex h-[38px] w-full items-center gap-3 rounded-lg px-3.5 text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'settings'
                  ? 'bg-[#EFF6FF] font-medium text-[#2563EB] dark:bg-[#191F2A] dark:text-[#F0F6FC]'
                  : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#141922] dark:hover:text-[#E6EDF3]'
              }`}
            >
              {activeTab === 'settings' && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-[16px] w-[3px] -translate-y-1/2 rounded-r-full bg-[#2563EB] dark:bg-[#3B82F6]"
                />
              )}
              <Settings className="h-[16px] w-[16px] shrink-0" aria-hidden="true" />
              <span>连接设置</span>
            </button>

            {/* Sun / Moon Theme Icon Toggle */}
            <div className="mt-2.5 flex items-center gap-1.5 px-2.5">
              <button
                type="button"
                aria-label="切换为浅色模式"
                aria-pressed={theme === 'light'}
                onClick={() => onThemeChange('light')}
                className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[#EFF6FF] text-[#2563EB]'
                    : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#64748B] dark:hover:bg-[#191F2A] dark:hover:text-[#E6EDF3]'
                }`}
              >
                <Sun className="h-[16px] w-[16px]" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="切换为深色模式"
                aria-pressed={theme === 'dark'}
                onClick={() => onThemeChange('dark')}
                className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'text-[#E6EDF3] hover:bg-[#191F2A]'
                    : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                }`}
              >
                <Moon className="h-[16px] w-[16px]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Workspace (Internal Scroll Only) */}
        <main className="lulu-scroll flex-1 min-w-0 h-full overflow-y-auto bg-[#F6F8FA] dark:bg-[#0D1117]">
          <div className="px-8 py-7 max-w-[960px]">
            {activeTab === 'connect' && (
              <>
                {/* Top Title + Primary Action */}
                <div className="flex items-center justify-between gap-4">
                  <h1 className="text-[22px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F6FC]">
                    连接电脑
                  </h1>

                  <button
                    type="button"
                    onClick={onOpenAddModal}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[7px] bg-[#2563EB] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#1D4ED8] active:scale-[0.99] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>添加电脑</span>
                  </button>
                </div>

                {/* Quality Preset Capsule Bar + FPS Dropdown */}
                <div className="mt-4 mb-6 flex flex-wrap items-center gap-2.5">
                  <div
                    role="group"
                    aria-label="画质预设"
                    className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#EEF2F6] p-[3px] dark:border-[#30363D] dark:bg-[#161B22]"
                  >
                    {QUALITY_PRESETS.map((preset) => {
                      const selected = qualityPreset === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => onQualityPresetChange(preset.id)}
                          className={`h-[28px] rounded-full px-3.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            selected
                              ? 'bg-[#2563EB] text-white shadow-xs dark:bg-[#2E4268] dark:text-[#F0F6FC]'
                              : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#E6EDF3]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Frame Rate Dropdown */}
                  <div ref={fpsDropdownRef} className="relative">
                    <button
                      type="button"
                      aria-label={`帧率设置：${fps} FPS`}
                      aria-haspopup="listbox"
                      aria-expanded={fpsDropdownOpen}
                      onClick={() => setFpsDropdownOpen((prev) => !prev)}
                      className="inline-flex h-[34px] items-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-white px-3.5 text-[13px] font-mono tabular-nums text-[#0F172A] transition-colors hover:border-[#CBD5E1] dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#E6EDF3] dark:hover:border-[#484F58] cursor-pointer whitespace-nowrap"
                    >
                      <span>{fps} FPS</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-[#64748B] transition-transform dark:text-[#8B949E] ${
                          fpsDropdownOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {fpsDropdownOpen && (
                      <div
                        role="listbox"
                        aria-label="选择目标帧率"
                        className="absolute left-0 top-full mt-1.5 w-[124px] rounded-lg border border-[#E2E8F0] bg-white py-1 shadow-lg dark:border-[#30363D] dark:bg-[#1C2128] dark:shadow-black/50 z-30"
                      >
                        {FRAME_RATE_OPTIONS.map((option) => {
                          const active = fps === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() => {
                                onFpsChange(option);
                                setFpsDropdownOpen(false);
                              }}
                              className={`flex w-full items-center justify-between px-3 py-1.5 text-[13px] font-mono tabular-nums transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-[#26354E] dark:text-[#60A5FA]'
                                  : 'text-[#334155] hover:bg-[#F1F5F9] dark:text-[#C9D1D9] dark:hover:bg-[#262C36]'
                              }`}
                            >
                              <span>{option} FPS</span>
                              {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* 2-Column Responsive Device Cards Grid */}
                {devices.length > 0 ? (
                  <div
                    data-testid="desktop-device-grid"
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    {devices.map((device) => (
                      <DeviceCard
                        key={device.id}
                        device={device}
                        variant="desktop"
                        isConnecting={connectingId === device.id}
                        onEnterDesktop={onEnterDesktop}
                        onDisconnect={onDisconnect}
                        onToggleStatus={onToggleStatus}
                        onPingDevice={onPingDevice}
                        onRemoveDevice={onRemoveDevice}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="max-w-[520px] rounded-[10px] border border-[#E2E8F0] bg-white p-8 text-center dark:border-[#30363D] dark:bg-[#161B22]">
                    <p className="text-[15px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                      暂无已保存的电脑
                    </p>
                    <p className="mt-1 text-[13px] text-[#64748B] dark:text-[#8B949E]">
                      点击右上角添加远程主机，或恢复默认示例设备。
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={onOpenAddModal}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 text-[13px] font-medium text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>添加电脑</span>
                      </button>
                      <button
                        type="button"
                        onClick={onRestoreDemoDevices}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#CBD5E1] px-3.5 text-[13px] font-medium text-[#334155] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#C9D1D9] dark:hover:bg-[#21262D] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>恢复默认设备</span>
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === 'share' && (
              <div className="max-w-[600px]">
                <h1 className="text-[22px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F6FC]">
                  让别人连接我
                </h1>
                <p className="mt-1.5 text-[13px] text-[#64748B] dark:text-[#8B949E]">
                  分享本机组网地址，供受信任设备直接发起远程桌面连接。
                </p>

                <div className="mt-6 rounded-[10px] border border-[#E2E8F0] bg-white p-5 dark:border-[#30363D] dark:bg-[#161B22]">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[13px] text-[#64748B] dark:text-[#8B949E]">
                        本机识别地址
                      </p>
                      <p className="mt-1 font-mono tabular-nums text-[20px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                        100.64.8.12
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyLocalIp}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] px-3.5 text-[13px] font-medium text-[#334155] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#E6EDF3] dark:hover:bg-[#21262D] cursor-pointer whitespace-nowrap"
                    >
                      {copiedLocalIp ? (
                        <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedLocalIp ? '已复制' : '复制地址'}</span>
                    </button>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 dark:border-[#21262D]">
                    <div>
                      <p className="text-[14px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                        允许远程接入
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#8B949E]">
                        关闭后将拒绝来自外部的新建远程会话请求
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={allowIncoming}
                      aria-label="允许远程接入"
                      onClick={() => setAllowIncoming((v) => !v)}
                      className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
                        allowIncoming
                          ? 'bg-[#2563EB] dark:bg-[#3B82F6]'
                          : 'bg-[#CBD5E1] dark:bg-[#30363D]'
                      }`}
                    >
                      <span
                        className={`block h-4.5 w-4.5 rounded-full bg-white transition-transform ${
                          allowIncoming ? 'translate-x-5.5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="max-w-[600px]">
                <h1 className="text-[22px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F6FC]">
                  连接设置
                </h1>
                <p className="mt-1.5 text-[13px] text-[#64748B] dark:text-[#8B949E]">
                  调整默认串流画质、硬件解码及客户端外观。
                </p>

                <div className="mt-6 divide-y divide-[#E2E8F0] rounded-[10px] border border-[#E2E8F0] bg-white dark:divide-[#21262D] dark:border-[#30363D] dark:bg-[#161B22]">
                  <div className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="text-[14px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                        默认画质预设
                      </p>
                      <p className="text-[12px] text-[#64748B] dark:text-[#8B949E]">
                        与「连接电脑」首页预设实时同步
                      </p>
                    </div>
                    <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 dark:border-[#30363D] dark:bg-[#0D1117]">
                      {QUALITY_PRESETS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onQualityPresetChange(p.id)}
                          className={`h-7 rounded-md px-2.5 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            qualityPreset === p.id
                              ? 'bg-[#2563EB] text-white dark:bg-[#2E4268] dark:text-[#F0F6FC]'
                              : 'text-[#64748B] dark:text-[#8B949E]'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="text-[14px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                        硬件加速解码
                      </p>
                      <p className="text-[12px] text-[#64748B] dark:text-[#8B949E]">
                        优先使用 GPU 解码 H.265 / AV1 视频流以降低延迟
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={hardwareDecode}
                      aria-label="硬件加速解码"
                      onClick={() => setHardwareDecode((v) => !v)}
                      className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
                        hardwareDecode
                          ? 'bg-[#2563EB] dark:bg-[#3B82F6]'
                          : 'bg-[#CBD5E1] dark:bg-[#30363D]'
                      }`}
                    >
                      <span
                        className={`block h-4.5 w-4.5 rounded-full bg-white transition-transform ${
                          hardwareDecode ? 'translate-x-5.5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="text-[14px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                        界面外观
                      </p>
                      <p className="text-[12px] text-[#64748B] dark:text-[#8B949E]">
                        在深色与浅色主题之间切换
                      </p>
                    </div>
                    <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 dark:border-[#30363D] dark:bg-[#0D1117]">
                      <button
                        type="button"
                        onClick={() => onThemeChange('dark')}
                        className={`h-7 rounded-md px-3 text-[12px] font-medium cursor-pointer ${
                          theme === 'dark'
                            ? 'bg-[#2E4268] text-[#F0F6FC]'
                            : 'text-[#64748B]'
                        }`}
                      >
                        深色
                      </button>
                      <button
                        type="button"
                        onClick={() => onThemeChange('light')}
                        className={`h-7 rounded-md px-3 text-[12px] font-medium cursor-pointer ${
                          theme === 'light'
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#8B949E]'
                        }`}
                      >
                        浅色
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
