import type {
  DiagnosticCheckItem,
  FrameRateOption,
  QualityPreset,
  QualityPresetId,
  RemoteDevice,
} from '../types';

export const DEFAULT_PORT = 47989;

export const LOCAL_HOST_INFO = {
  hostname: 'DESKTOP-LULU-PC',
  lanIp: '192.168.1.108',
  tailscaleIp: '100.64.12.8',
  sunshineUrl: 'https://localhost:47990',
};

export const QUALITY_PRESETS: QualityPreset[] = [
  {
    id: 'office-1080p',
    label: '办公 1080p',
    resolution: '1920×1080',
    bitrateMbps: 12,
  },
  {
    id: 'smooth',
    label: '流畅',
    resolution: '1280×720',
    bitrateMbps: 6,
  },
  {
    id: 'hd',
    label: '高清',
    resolution: '2560×1440',
    bitrateMbps: 24,
  },
];

export const FRAME_RATE_OPTIONS: FrameRateOption[] = [30, 60, 120, 144];

export const INITIAL_DEVICES: RemoteDevice[] = [
  {
    id: 'dev-study-pc',
    name: '书房台式机',
    ip: '100.64.12.8',
    port: DEFAULT_PORT,
    status: 'online',
    latencyMs: 12,
    paired: true,
    connected: false,
    osLabel: 'Windows 11 Pro',
  },
  {
    id: 'dev-work-station',
    name: '公司工作站',
    ip: '100.64.18.21',
    port: DEFAULT_PORT,
    status: 'online',
    latencyMs: 18,
    paired: true,
    connected: false,
    osLabel: 'Windows 11 Enterprise',
  },
  {
    id: 'dev-living-host',
    name: '客厅主机',
    ip: '100.64.25.4',
    port: DEFAULT_PORT,
    status: 'offline',
    latencyMs: null,
    paired: true,
    connected: false,
    osLabel: 'Windows 11 Home',
  },
];

export const INITIAL_DIAGNOSTICS: DiagnosticCheckItem[] = [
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
    detail: 'P2P 直连通道 · 平均延迟 12 ms · 丢包 0%',
    statusLabel: '通畅',
    status: 'healthy',
  },
];

const IPV4_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

export function isValidIpv4(ip: string): boolean {
  return IPV4_REGEX.test(ip.trim());
}

export function isValidPort(portInput: string | number): boolean {
  const raw = String(portInput).trim();
  if (!/^\d+$/.test(raw)) return false;
  const num = Number(raw);
  return Number.isInteger(num) && num >= 1 && num <= 65535;
}

export interface DeviceValidationResult {
  valid: boolean;
  nameError?: string;
  ipError?: string;
  portError?: string;
}

export function validateDeviceInput(
  name: string,
  ip: string,
  existingDevices: RemoteDevice[],
  portInput: string | number = DEFAULT_PORT,
  editingDeviceId?: string
): DeviceValidationResult {
  const trimmedName = name.trim();
  const trimmedIp = ip.trim();

  let nameError: string | undefined;
  let ipError: string | undefined;
  let portError: string | undefined;

  if (!trimmedName) {
    nameError = '请输入电脑名称';
  } else if (trimmedName.length > 24) {
    nameError = '电脑名称不能超过 24 个字符';
  }

  if (!trimmedIp) {
    ipError = '请输入组网或局域网地址';
  } else if (!isValidIpv4(trimmedIp)) {
    ipError = '请输入有效的 IPv4 地址（例如 100.64.30.9）';
  } else if (
    existingDevices.some((d) => d.ip === trimmedIp && d.id !== editingDeviceId)
  ) {
    ipError = '该 IP 地址已存在于设备列表中';
  }

  if (!isValidPort(portInput)) {
    portError = '端口需为 1–65535 之间的整数';
  }

  return {
    valid: !nameError && !ipError && !portError,
    nameError,
    ipError,
    portError,
  };
}

export function createDeviceRecord(
  name: string,
  ip: string,
  port: number = DEFAULT_PORT,
  latencyMs = 15,
  paired = false
): RemoteDevice {
  return {
    id: `dev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim(),
    ip: ip.trim(),
    port,
    status: 'online',
    latencyMs,
    paired,
    connected: false,
    osLabel: 'Windows 11',
  };
}

export function updateDeviceRecord(
  devices: RemoteDevice[],
  deviceId: string,
  updates: { name: string; ip: string; port: number }
): RemoteDevice[] {
  return devices.map((device) => {
    if (device.id !== deviceId) return device;
    return {
      ...device,
      name: updates.name.trim(),
      ip: updates.ip.trim(),
      port: updates.port,
    };
  });
}

export function markDevicePaired(
  devices: RemoteDevice[],
  deviceId: string
): RemoteDevice[] {
  return devices.map((device) => {
    if (device.id !== deviceId) return device;
    return {
      ...device,
      paired: true,
    };
  });
}

export function generatePairingPin(seed?: number): string {
  if (typeof seed === 'number') {
    const normalized = Math.abs(Math.floor(seed)) % 10000;
    return String(normalized).padStart(4, '0');
  }
  const value = Math.floor(1000 + Math.random() * 9000);
  return String(value);
}

export function toggleDeviceOnlineState(
  devices: RemoteDevice[],
  deviceId: string
): RemoteDevice[] {
  return devices.map((device) => {
    if (device.id !== deviceId) return device;
    if (device.status === 'online') {
      return {
        ...device,
        status: 'offline',
        latencyMs: null,
        connected: false,
      };
    }
    return {
      ...device,
      status: 'online',
      latencyMs: 14,
      connected: false,
    };
  });
}

export function setDeviceConnectedState(
  devices: RemoteDevice[],
  deviceId: string,
  connected: boolean
): RemoteDevice[] {
  return devices.map((device) => {
    if (device.id !== deviceId) return device;
    if (device.status !== 'online') return device;
    return {
      ...device,
      connected,
    };
  });
}

export function removeDeviceById(
  devices: RemoteDevice[],
  deviceId: string
): RemoteDevice[] {
  return devices.filter((device) => device.id !== deviceId);
}

export function jitterOnlineLatencies(
  devices: RemoteDevice[],
  deltaSequence: number[] = [-1, 2, -2, 1]
): RemoteDevice[] {
  return devices.map((device, index) => {
    if (device.status !== 'online' || device.latencyMs === null) {
      return device;
    }
    const delta = deltaSequence[index % deltaSequence.length] ?? 0;
    const nextLatency = Math.max(6, Math.min(89, device.latencyMs + delta));
    return {
      ...device,
      latencyMs: nextLatency,
    };
  });
}

export function getQualityPresetById(id: QualityPresetId): QualityPreset {
  return QUALITY_PRESETS.find((p) => p.id === id) ?? QUALITY_PRESETS[0];
}
