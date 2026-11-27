import React, { useState } from 'react';
import { Monitor, Plus, RotateCw, Settings, Wifi } from 'lucide-react';
import type {
  DiagnosticCheckItem,
  FrameRateOption,
  MobileNavTab,
  QualityPresetId,
  RemoteDevice,
  ThemeMode,
} from '../types';
import { AndroidActionSheet } from './AndroidActionSheet';
import { ConnectionSettingsView } from './ConnectionSettingsView';
import { DeviceCard } from './DeviceCard';
import { EmptyDeviceState } from './EmptyDeviceState';

interface AndroidMobileViewProps {
  devices: RemoteDevice[];
  activeTab: MobileNavTab;
  onTabChange: (tab: MobileNavTab) => void;
  qualityPreset: QualityPresetId;
  onQualityPresetChange: (preset: QualityPresetId) => void;
  fps: FrameRateOption;
  onFpsChange: (fps: FrameRateOption) => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  connectingId: string | null;
  diagnostics: DiagnosticCheckItem[];
  isCheckingDiagnostics: boolean;
  onRecheckDiagnostics: () => void;
  onRefreshAll: () => void;
  onOpenAddModal: () => void;
  onEditDevice: (device: RemoteDevice) => void;
  onEnterDesktop: (device: RemoteDevice) => void;
  onStartPair: (device: RemoteDevice) => void;
  onDisconnect: (device: RemoteDevice) => void;
  onRemoveDevice: (deviceId: string) => void;
}

export const AndroidMobileView: React.FC<AndroidMobileViewProps> = ({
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
  diagnostics,
  isCheckingDiagnostics,
  onRecheckDiagnostics,
  onRefreshAll,
  onOpenAddModal,
  onEditDevice,
  onEnterDesktop,
  onStartPair,
  onDisconnect,
  onRemoveDevice,
}) => {
  const [refreshing, setRefreshing] = useState(false);
  const [sheetDeviceId, setSheetDeviceId] = useState<string | null>(null);

  const sheetDevice =
    devices.find((device) => device.id === sheetDeviceId) ?? null;

  const handleRefresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    onRefreshAll();
    window.setTimeout(() => setRefreshing(false), 480);
  };

  return (
    <div className="flex flex-1 min-h-0 items-center justify-center overflow-hidden bg-[#E5EAF0] p-2.5 dark:bg-[#05070B]">
      {/* Centered 390x844 Android Phone Viewport */}
      <div
        data-testid="android-viewport"
        className="relative flex h-[min(844px,100%)] w-[390px] max-w-full flex-col overflow-hidden rounded-[28px] border border-[#CBD5E1] bg-[#F6F8FA] text-[#0F172A] shadow-2xl dark:border-[#2B313C] dark:bg-[#0D1117] dark:text-[#E6EDF3]"
      >
        {/* Android Status Bar */}
        <div
          aria-hidden="true"
          className="flex h-7 shrink-0 items-center justify-end gap-1.5 bg-[#F6F8FA] px-4 text-[#1E293B] select-none dark:bg-[#0D1117] dark:text-[#E6EDF3]"
        >
          <Wifi className="h-3.5 w-3.5 stroke-[2.2]" />
          <svg className="h-3 w-3" viewBox="0 0 12 12" fill="currentColor">
            <path d="M1 11h10V1L1 11z" opacity="0.32" />
            <path d="M1 11h7V4L1 11z" />
          </svg>
          <svg className="h-3.5 w-2.5" viewBox="0 0 10 14" fill="currentColor">
            <rect x="3" y="0.5" width="4" height="1.5" rx="0.5" />
            <rect x="1.5" y="2.2" width="7" height="11" rx="1.2" />
          </svg>
          <span className="ml-0.5 font-mono tabular-nums text-[12px] font-medium">
            10:11
          </span>
        </div>

        {/* Android Top AppBar */}
        <header className="flex h-[52px] shrink-0 items-center justify-between bg-[#F6F8FA] px-4 dark:bg-[#0D1117]">
          <h1 className="text-[20px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F6FC]">
            {activeTab === 'connect' ? 'LULU 远程' : '连接设置'}
          </h1>

          {activeTab === 'connect' && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleRefresh}
                aria-label="刷新设备列表"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#475569] transition-colors hover:bg-[#E2E8F0]/70 hover:text-[#0F172A] dark:text-[#C9D1D9] dark:hover:bg-[#1C222D] dark:hover:text-[#F0F6FC] cursor-pointer"
              >
                <RotateCw
                  className={`h-[19px] w-[19px] ${refreshing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={onOpenAddModal}
                aria-label="添加电脑"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#475569] transition-colors hover:bg-[#E2E8F0]/70 hover:text-[#0F172A] dark:text-[#C9D1D9] dark:hover:bg-[#1C222D] dark:hover:text-[#F0F6FC] cursor-pointer"
              >
                <Plus className="h-[22px] w-[22px]" aria-hidden="true" />
              </button>
            </div>
          )}
        </header>

        {/* Scrollable Content Body */}
        <main className="lulu-scroll flex-1 min-h-0 overflow-y-auto px-4 pt-2.5 pb-4">
          {activeTab === 'connect' ? (
            devices.length > 0 ? (
              <div data-testid="mobile-device-list" className="space-y-4">
                {devices.map((device) => (
                  <DeviceCard
                    key={device.id}
                    device={device}
                    variant="mobile"
                    isConnecting={connectingId === device.id}
                    onEnterDesktop={onEnterDesktop}
                    onStartPair={onStartPair}
                    onDisconnect={onDisconnect}
                    onEditDevice={onEditDevice}
                    onRemoveDevice={onRemoveDevice}
                    onOpenMobileMenu={(target) => setSheetDeviceId(target.id)}
                  />
                ))}
              </div>
            ) : (
              <EmptyDeviceState
                variant="mobile"
                onAddFirstDevice={onOpenAddModal}
              />
            )
          ) : (
            <ConnectionSettingsView
              variant="mobile"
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
        </main>

        {/* Android Bottom 2-Tab Navigation Bar */}
        <nav
          aria-label="底部导航栏"
          className="flex h-[64px] shrink-0 items-center justify-around border-t border-[#E2E8F0] bg-[#FFFFFF] px-4 select-none dark:border-[#1E242D] dark:bg-[#12161E]"
        >
          <button
            type="button"
            onClick={() => onTabChange('connect')}
            aria-current={activeTab === 'connect' ? 'page' : undefined}
            className={`inline-flex h-[42px] items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'connect'
                ? 'bg-[#2563EB]/12 text-[#2563EB] dark:bg-[#23334F] dark:text-[#60A5FA]'
                : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <Monitor className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            <span>连接电脑</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('settings')}
            aria-current={activeTab === 'settings' ? 'page' : undefined}
            className={`inline-flex h-[42px] items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'settings'
                ? 'bg-[#2563EB]/12 text-[#2563EB] dark:bg-[#23334F] dark:text-[#60A5FA]'
                : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <Settings className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            <span>连接设置</span>
          </button>
        </nav>

        {/* Android BottomSheet Drawer Anchored Inside Phone Viewport */}
        <AndroidActionSheet
          device={sheetDevice}
          onClose={() => setSheetDeviceId(null)}
          onEdit={onEditDevice}
          onDisconnect={onDisconnect}
          onDelete={onRemoveDevice}
          onGoToSettings={() => onTabChange('settings')}
        />
      </div>
    </div>
  );
};
