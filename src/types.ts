export type ViewportMode = 'windows' | 'android';

export type ThemeMode = 'dark' | 'light';

export type DesktopNavTab = 'connect' | 'share' | 'settings';

export type MobileNavTab = 'connect' | 'settings';

export type QualityPresetId = 'office-1080p' | 'smooth' | 'hd';

export type FrameRateOption = 30 | 60 | 120 | 144;

export type DeviceStatus = 'online' | 'offline';

export interface RemoteDevice {
  id: string;
  name: string;
  ip: string;
  port: number;
  status: DeviceStatus;
  latencyMs: number | null;
  paired: boolean;
  connected?: boolean;
  osLabel?: string;
}

export interface QualityPreset {
  id: QualityPresetId;
  label: string;
  resolution: string;
  bitrateMbps: number;
}

export type ToastTone = 'success' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  text: string;
  tone?: ToastTone;
}

export type DiagnosticStatus = 'healthy' | 'checking' | 'warning';

export interface DiagnosticCheckItem {
  id: 'tailscale' | 'moonlight' | 'network';
  title: string;
  detail: string;
  statusLabel: string;
  status: DiagnosticStatus;
}
