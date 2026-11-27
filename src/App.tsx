import { useEffect, useMemo, useState } from 'react';
import { AddDeviceModal } from './components/AddDeviceModal';
import { AndroidMobileView } from './components/AndroidMobileView';
import { PreviewTopBar } from './components/PreviewTopBar';
import { RemoteSessionModal } from './components/RemoteSessionModal';
import { WindowsDesktopView } from './components/WindowsDesktopView';
import type {
  DesktopNavTab,
  FrameRateOption,
  MobileNavTab,
  QualityPresetId,
  RemoteDevice,
  ThemeMode,
  ViewportMode,
} from './types';
import {
  INITIAL_DEVICES,
  createDeviceRecord,
  getQualityPresetById,
  jitterOnlineLatencies,
  removeDeviceById,
  setDeviceConnectedState,
  toggleDeviceOnlineState,
} from './utils/devices';

export default function App() {
  const [viewport, setViewport] = useState<ViewportMode>('windows');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [desktopTab, setDesktopTab] = useState<DesktopNavTab>('connect');
  const [mobileTab, setMobileTab] = useState<MobileNavTab>('connect');

  const [qualityPreset, setQualityPreset] = useState<QualityPresetId>('office-1080p');
  const [fps, setFps] = useState<FrameRateOption>(60);
  const [devices, setDevices] = useState<RemoteDevice[]>(INITIAL_DEVICES);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [activeSessionDeviceId, setActiveSessionDeviceId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const activeSessionDevice = useMemo(
    () => devices.find((d) => d.id === activeSessionDeviceId) ?? null,
    [devices, activeSessionDeviceId]
  );

  const currentPresetInfo = useMemo(
    () => getQualityPresetById(qualityPreset),
    [qualityPreset]
  );

  const handleAddDevice = (name: string, ip: string) => {
    const newDevice = createDeviceRecord(name, ip, 14);
    setDevices((prev) => [...prev, newDevice]);
  };

  const handleEnterDesktop = (device: RemoteDevice) => {
    if (device.status !== 'online' || connectingId) return;
    if (device.connected) {
      setActiveSessionDeviceId(device.id);
      return;
    }
    setConnectingId(device.id);
    window.setTimeout(() => {
      setDevices((prev) => setDeviceConnectedState(prev, device.id, true));
      setConnectingId(null);
      setActiveSessionDeviceId(device.id);
    }, 320);
  };

  const handleDisconnect = (device: RemoteDevice) => {
    if (activeSessionDeviceId === device.id) {
      setActiveSessionDeviceId(null);
    }
    setDevices((prev) => {
      const target = prev.find((d) => d.id === device.id);
      if (!target) return prev;
      if (target.connected) {
        return setDeviceConnectedState(prev, device.id, false);
      }
      return toggleDeviceOnlineState(prev, device.id);
    });
  };

  const handleToggleStatus = (deviceId: string) => {
    if (activeSessionDeviceId === deviceId) {
      setActiveSessionDeviceId(null);
    }
    setDevices((prev) => toggleDeviceOnlineState(prev, deviceId));
  };

  const handlePingDevice = (deviceId: string) => {
    setDevices((prev) =>
      prev.map((device) => {
        if (device.id !== deviceId || device.status !== 'online' || device.latencyMs === null) {
          return device;
        }
        const delta = (device.latencyMs % 3) - 1 || 1;
        return {
          ...device,
          latencyMs: Math.max(8, Math.min(48, device.latencyMs + delta)),
        };
      })
    );
  };

  const handleRefreshAll = () => {
    setDevices((prev) => jitterOnlineLatencies(prev));
  };

  const handleRemoveDevice = (deviceId: string) => {
    if (activeSessionDeviceId === deviceId) {
      setActiveSessionDeviceId(null);
    }
    setDevices((prev) => removeDeviceById(prev, deviceId));
  };

  const handleRestoreDemoDevices = () => {
    setDevices(INITIAL_DEVICES);
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#F6F8FA] dark:bg-[#0D1117]">
      <PreviewTopBar
        viewport={viewport}
        onViewportChange={setViewport}
        theme={theme}
        onThemeChange={setTheme}
      />

      {viewport === 'windows' ? (
        <WindowsDesktopView
          devices={devices}
          activeTab={desktopTab}
          onTabChange={setDesktopTab}
          qualityPreset={qualityPreset}
          onQualityPresetChange={setQualityPreset}
          fps={fps}
          onFpsChange={setFps}
          theme={theme}
          onThemeChange={setTheme}
          connectingId={connectingId}
          onOpenAddModal={() => setAddModalOpen(true)}
          onEnterDesktop={handleEnterDesktop}
          onDisconnect={handleDisconnect}
          onToggleStatus={handleToggleStatus}
          onPingDevice={handlePingDevice}
          onRemoveDevice={handleRemoveDevice}
          onRestoreDemoDevices={handleRestoreDemoDevices}
        />
      ) : (
        <AndroidMobileView
          devices={devices}
          activeTab={mobileTab}
          onTabChange={setMobileTab}
          qualityPreset={qualityPreset}
          onQualityPresetChange={setQualityPreset}
          fps={fps}
          onFpsChange={setFps}
          theme={theme}
          onThemeChange={setTheme}
          connectingId={connectingId}
          onRefreshAll={handleRefreshAll}
          onOpenAddModal={() => setAddModalOpen(true)}
          onEnterDesktop={handleEnterDesktop}
          onDisconnect={handleDisconnect}
          onToggleStatus={handleToggleStatus}
          onPingDevice={handlePingDevice}
          onRemoveDevice={handleRemoveDevice}
          onRestoreDemoDevices={handleRestoreDemoDevices}
        />
      )}

      <AddDeviceModal
        open={addModalOpen}
        existingDevices={devices}
        onClose={() => setAddModalOpen(false)}
        onAddDevice={handleAddDevice}
      />

      <RemoteSessionModal
        device={activeSessionDevice}
        preset={currentPresetInfo}
        fps={fps}
        onMinimize={() => setActiveSessionDeviceId(null)}
        onDisconnect={handleDisconnect}
      />
    </div>
  );
}
