import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Minus,
  Monitor,
  Moon,
  Plus,
  Settings,
  Share2,
  Square,
  Sun,
  X,
} from 'lucide-react';
import type {
  DesktopNavTab,
  DiagnosticCheckItem,
  FrameRateOption,
  QualityPresetId,
  RemoteDevice,
  ThemeMode,
  ToastTone,
} from '../types';
import { FRAME_RATE_OPTIONS, QUALITY_PRESETS } from '../utils/devices';
import { ConnectionSettingsView } from './ConnectionSettingsView';
import { DeviceCard } from './DeviceCard';
import { EmptyDeviceState } from './EmptyDeviceState';
import { LuluLogo } from './LuluLogo';
import { ShareHostView } from './ShareHostView';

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
  hostServiceEnabled: boolean;
  onToggleHostService: () => void;
  autoStartTray: boolean;
  onToggleAutoStartTray: () => void;
  pairingAlertEnabled: boolean;
  onTogglePairingAlert: () => void;
  diagnostics: DiagnosticCheckItem[];
  isCheckingDiagnostics: boolean;
  onRecheckDiagnostics: () => void;
  onOpenAddModal: () => void;
  onEditDevice: (device: RemoteDevice) => void;
  onEnterDesktop: (device: RemoteDevice) => void;
  onStartPair: (device: RemoteDevice) => void;
  onDisconnect: (device: RemoteDevice) => void;
  onRemoveDevice: (deviceId: string) => void;
  onNotify: (text: string, tone?: ToastTone) => void;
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
  hostServiceEnabled,
  onToggleHostService,
  autoStartTray,
  onToggleAutoStartTray,
  pairingAlertEnabled,
  onTogglePairingAlert,
  diagnostics,
  isCheckingDiagnostics,
  onRecheckDiagnostics,
  onOpenAddModal,
  onEditDevice,
  onEnterDesktop,
  onStartPair,
  onDisconnect,
  onRemoveDevice,
  onNotify,
}) => {
  const [fpsDropdownOpen, setFpsDropdownOpen] = useState(false);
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
          <button
            type="button"
            aria-label="最小化窗口"
            onClick={() => onNotify('已最小化至系统托盘（原型演示）', 'info')}
            className="flex h-[32px] w-[40px] items-center justify-center rounded-sm text-[#64748B] transition-colors hover:bg-[#E2E8F0]/70 hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:bg-[#1C222D] dark:hover:text-[#F0F6FC] cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="最大化窗口"
            onClick={() => onNotify('窗口已适应当前预览视口', 'info')}
            className="flex h-[32px] w-[40px] items-center justify-center rounded-sm text-[#64748B] transition-colors hover:bg-[#E2E8F0]/70 hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:bg-[#1C222D] dark:hover:text-[#F0F6FC] cursor-pointer"
          >
            <Square className="h-3 w-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="关闭窗口"
            onClick={() => onNotify('应用保持在后台托盘运行', 'info')}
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

                {/* 2-Column Responsive Device Cards Grid or Empty State */}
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
                        onStartPair={onStartPair}
                        onDisconnect={onDisconnect}
                        onEditDevice={onEditDevice}
                        onRemoveDevice={onRemoveDevice}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyDeviceState
                    variant="desktop"
                    onAddFirstDevice={onOpenAddModal}
                  />
                )}
              </>
            )}

            {activeTab === 'share' && (
              <ShareHostView
                serviceEnabled={hostServiceEnabled}
                onToggleService={onToggleHostService}
                autoStartTray={autoStartTray}
                onToggleAutoStartTray={onToggleAutoStartTray}
                pairingAlertEnabled={pairingAlertEnabled}
                onTogglePairingAlert={onTogglePairingAlert}
                onNotify={onNotify}
              />
            )}

            {activeTab === 'settings' && (
              <ConnectionSettingsView
                variant="desktop"
                diagnostics={diagnostics}
                isCheckingDiagnostics={isCheckingDiagnostics}
                onRecheckDiagnostics={onRecheckDiagnostics}
                qualityPreset={qualityPreset}
                onQualityPresetChange={onQualityPresetChange}
                fps={fps}
                onFpsChange={onFpsChange}
                theme={theme}
                onThemeChange={onThemeChange}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
