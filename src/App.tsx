import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AddDeviceModal } from './components/AddDeviceModal';
import { AndroidMobileView } from './components/AndroidMobileView';
import { PairPinModal } from './components/PairPinModal';
import { PreviewTopBar } from './components/PreviewTopBar';
import { ToastStack } from './components/ToastStack';
import { WindowsDesktopView } from './components/WindowsDesktopView';
import type {
  DesktopNavTab,
  DiagnosticCheckItem,
  FrameRateOption,
  MobileNavTab,
  QualityPresetId,
  RemoteDevice,
  ThemeMode,
  ToastMessage,
  ToastTone,
  ViewportMode,
} from './types';
import {
  INITIAL_DEVICES,
  INITIAL_DIAGNOSTICS,
  createDeviceRecord,
  generatePairingPin,
  getQualityPresetById,
  jitterOnlineLatencies,
  markDevicePaired,
  removeDeviceById,
  setDeviceConnectedState,
  toggleDeviceOnlineState,
  updateDeviceRecord,
} from './utils/devices';

export default function App() {
  const [viewport, setViewport] = useState<ViewportMode>('windows');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [desktopTab, setDesktopTab] = useState<DesktopNavTab>('connect');
  const [mobileTab, setMobileTab] = useState<MobileNavTab>('connect');
  const [showEmptyDemo, setShowEmptyDemo] = useState(false);

  const [qualityPreset, setQualityPreset] = useState<QualityPresetId>('office-1080p');
  const [fps, setFps] = useState<FrameRateOption>(60);
  const [devices, setDevices] = useState<RemoteDevice[]>(INITIAL_DEVICES);

  // Host sharing page state
  const [hostServiceEnabled, setHostServiceEnabled] = useState(true);
  const [autoStartTray, setAutoStartTray] = useState(true);
  const [pairingAlertEnabled, setPairingAlertEnabled] = useState(true);

  // Diagnostics checklist state
  const [diagnostics, setDiagnostics] = useState<DiagnosticCheckItem[]>(INITIAL_DIAGNOSTICS);
  const [isCheckingDiagnostics, setIsCheckingDiagnostics] = useState(false);

  // Modals & connection loading state
  const [deviceModalOpen, setDeviceModalOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<RemoteDevice | null>(null);
  const [pairingDeviceId, setPairingDeviceId] = useState<string | null>(null);
  const [pairingPin, setPairingPin] = useState<string>('4829');
  const hasGeneratedPinOnce = useRef(false);

  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, tone: ToastTone = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 2600);
    },
    []
  );

  const visibleDevices = useMemo(
    () => (showEmptyDemo ? [] : devices),
    [showEmptyDemo, devices]
  );

  const pairingDevice = useMemo(
    () => devices.find((d) => d.id === pairingDeviceId) ?? null,
    [devices, pairingDeviceId]
  );

  const handleOpenAddModal = () => {
    setEditingDevice(null);
    setDeviceModalOpen(true);
  };

  const handleOpenEditModal = (device: RemoteDevice) => {
    setEditingDevice(device);
    setDeviceModalOpen(true);
  };

  const handleSaveDevice = (payload: {
    id?: string;
    name: string;
    ip: string;
    port: number;
  }) => {
    if (payload.id) {
      setDevices((prev) =>
        updateDeviceRecord(prev, payload.id!, {
          name: payload.name,
          ip: payload.ip,
          port: payload.port,
        })
      );
      pushToast(`已更新「${payload.name}」配置`, 'success');
      return;
    }

    const created = createDeviceRecord(payload.name, payload.ip, payload.port, 14, false);
    setDevices((prev) => [...prev, created]);
    if (showEmptyDemo) {
      setShowEmptyDemo(false);
    }
    pushToast(`已添加「${created.name}」，点击「首次连接」完成配对`, 'info');
  };

  const handleStartPair = (device: RemoteDevice) => {
    if (!hasGeneratedPinOnce.current) {
      hasGeneratedPinOnce.current = true;
      setPairingPin('4829');
    } else {
      setPairingPin(generatePairingPin());
    }
    setPairingDeviceId(device.id);
  };

  const handleConfirmPaired = (device: RemoteDevice) => {
    setDevices((prev) => markDevicePaired(prev, device.id));
    setPairingDeviceId(null);
    pushToast(`已与「${device.name}」配对成功，现在可以直接进入桌面`, 'success');
  };

  const handleEnterDesktop = (device: RemoteDevice) => {
    if (device.status !== 'online' || !device.paired || connectingId) return;
    setConnectingId(device.id);
    const presetInfo = getQualityPresetById(qualityPreset);

    window.setTimeout(() => {
      setDevices((prev) => setDeviceConnectedState(prev, device.id, true));
      setConnectingId(null);
      pushToast(
        `已连接到「${device.name}」（${presetInfo.label} · ${fps} FPS）`,
        'success'
      );
    }, 1500);
  };

  const handleDisconnect = (device: RemoteDevice) => {
    if (connectingId === device.id) return;
    setDevices((prev) => {
      const target = prev.find((d) => d.id === device.id);
      if (!target) return prev;
      if (target.connected) {
        return setDeviceConnectedState(prev, device.id, false);
      }
      return toggleDeviceOnlineState(prev, device.id);
    });
    pushToast(`已断开与「${device.name}」的连接`, 'info');
  };

  const handleRemoveDevice = (deviceId: string) => {
    const target = devices.find((d) => d.id === deviceId);
    setDevices((prev) => removeDeviceById(prev, deviceId));
    if (pairingDeviceId === deviceId) {
      setPairingDeviceId(null);
    }
    if (target) {
      pushToast(`已删除「${target.name}」`, 'info');
    }
  };

  const handleRefreshAll = () => {
    setDevices((prev) => jitterOnlineLatencies(prev));
    pushToast('已刷新在线主机延迟', 'info');
  };

  const handleToggleHostService = () => {
    setHostServiceEnabled((prev) => {
      const next = !prev;
      pushToast(
        next ? '远程控制服务已开启' : '远程控制服务已停止',
        next ? 'success' : 'info'
      );
      return next;
    });
  };

  const handleToggleAutoStartTray = () => {
    setAutoStartTray((prev) => {
      const next = !prev;
      pushToast(
        next ? '已开启开机自动启动（后台托盘）' : '已关闭开机自动启动',
        'info'
      );
      return next;
    });
  };

  const handleTogglePairingAlert = () => {
    setPairingAlertEnabled((prev) => {
      const next = !prev;
      pushToast(
        next ? '已开启新设备配对弹窗提醒' : '已将配对提醒切换为托盘静默',
        'info'
      );
      return next;
    });
  };

  const handleRecheckDiagnostics = () => {
    if (isCheckingDiagnostics) return;
    setIsCheckingDiagnostics(true);
    setDiagnostics((prev) => prev.map((item) => ({ ...item, status: 'checking' })));

    window.setTimeout(() => {
      const nextLatency = 10 + Math.floor(Math.random() * 6);
      setDiagnostics([
        {
          id: 'tailscale',
          title: 'Tailscale 组网状态',
          detail: '已接入虚拟内网 · 100.64.12.8',
          statusLabel: '已连接',
          status: 'healthy',
        },
        {
          id: 'moonlight',
          title: 'Moonlight 客户端状态',
          detail: '核心串流引擎 v6.1.0 · 硬件解码就绪',
          statusLabel: '正常',
          status: 'healthy',
        },
        {
          id: 'network',
          title: '网络连通性',
          detail: `P2P 直连通道 · 平均延迟 ${nextLatency} ms · 丢包 0%`,
          statusLabel: '通畅',
          status: 'healthy',
        },
      ]);
      setIsCheckingDiagnostics(false);
      pushToast('组件与组网重新检测完成，状态正常', 'success');
    }, 700);
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#F6F8FA] dark:bg-[#0D1117]">
      <PreviewTopBar
        viewport={viewport}
        onViewportChange={setViewport}
        theme={theme}
        onThemeChange={setTheme}
        showEmptyDemo={showEmptyDemo}
        onToggleEmptyDemo={() => setShowEmptyDemo((prev) => !prev)}
      />

      {viewport === 'windows' ? (
        <WindowsDesktopView
          devices={visibleDevices}
          activeTab={desktopTab}
          onTabChange={setDesktopTab}
          qualityPreset={qualityPreset}
          onQualityPresetChange={setQualityPreset}
          fps={fps}
          onFpsChange={setFps}
          theme={theme}
          onThemeChange={setTheme}
          connectingId={connectingId}
          hostServiceEnabled={hostServiceEnabled}
          onToggleHostService={handleToggleHostService}
          autoStartTray={autoStartTray}
          onToggleAutoStartTray={handleToggleAutoStartTray}
          pairingAlertEnabled={pairingAlertEnabled}
          onTogglePairingAlert={handleTogglePairingAlert}
          diagnostics={diagnostics}
          isCheckingDiagnostics={isCheckingDiagnostics}
          onRecheckDiagnostics={handleRecheckDiagnostics}
          onOpenAddModal={handleOpenAddModal}
          onEditDevice={handleOpenEditModal}
          onEnterDesktop={handleEnterDesktop}
          onStartPair={handleStartPair}
          onDisconnect={handleDisconnect}
          onRemoveDevice={handleRemoveDevice}
          onNotify={pushToast}
        />
      ) : (
        <AndroidMobileView
          devices={visibleDevices}
          activeTab={mobileTab}
          onTabChange={setMobileTab}
          qualityPreset={qualityPreset}
          onQualityPresetChange={setQualityPreset}
          fps={fps}
          onFpsChange={setFps}
          theme={theme}
          onThemeChange={setTheme}
          connectingId={connectingId}
          diagnostics={diagnostics}
          isCheckingDiagnostics={isCheckingDiagnostics}
          onRecheckDiagnostics={handleRecheckDiagnostics}
          onRefreshAll={handleRefreshAll}
          onOpenAddModal={handleOpenAddModal}
          onEditDevice={handleOpenEditModal}
          onEnterDesktop={handleEnterDesktop}
          onStartPair={handleStartPair}
          onDisconnect={handleDisconnect}
          onRemoveDevice={handleRemoveDevice}
        />
      )}

      <AddDeviceModal
        open={deviceModalOpen}
        editingDevice={editingDevice}
        existingDevices={devices}
        onClose={() => {
          setDeviceModalOpen(false);
          setEditingDevice(null);
        }}
        onSaveDevice={handleSaveDevice}
      />

      <PairPinModal
        device={pairingDevice}
        pin={pairingPin}
        onClose={() => setPairingDeviceId(null)}
        onConfirmPaired={handleConfirmPaired}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
