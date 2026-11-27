import type { FrameRateOption, QualityPreset, QualityPresetId, RemoteDevice } from '../types';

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
    status: 'online',
    latencyMs: 12,
    connected: false,
    osLabel: 'Windows 11 Pro',
  },
  {
    id: 'dev-work-station',
    name: '公司工作站',
    ip: '100.64.18.21',
    status: 'online',
    latencyMs: 18,
    connected: false,
    osLabel: 'Windows 11 Enterprise',
  },
  {
    id: 'dev-living-host',
    name: '客厅主机',
    ip: '100.64.25.4',
    status: 'offline',
    latencyMs: null,
    connected: false,
    osLabel: 'Windows 11 Home',
  },
];

const IPV4_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

export function isValidIpv4(ip: string): boolean {
  return IPV4_REGEX.test(ip.trim());
}

export interface DeviceValidationResult {
  valid: boolean;
  nameError?: string;
  ipError?: string;
}

export function validateDeviceInput(
  name: string,
  ip: string,
  existingDevices: RemoteDevice[]
): DeviceValidationResult {
  const trimmedName = name.trim();
  const trimmedIp = ip.trim();

  let nameError: string | undefined;
  let ipError: string | undefined;

  if (!trimmedName) {
    nameError = '请输入电脑名称';
  } else if (trimmedName.length > 24) {
    nameError = '电脑名称不能超过 24 个字符';
  }

  if (!trimmedIp) {
    ipError = '请输入 IP 地址';
  } else if (!isValidIpv4(trimmedIp)) {
    ipError = '请输入有效的 IPv4 地址（例如 100.64.30.9）';
  } else if (existingDevices.some((d) => d.ip === trimmedIp)) {
    ipError = '该 IP 地址已存在于设备列表中';
  }

  return {
    valid: !nameError && !ipError,
    nameError,
    ipError,
  };
}

export function createDeviceRecord(
  name: string,
  ip: string,
  latencyMs = 15
): RemoteDevice {
  const cleanName = name.trim();
  const cleanIp = ip.trim();
  return {
    id: `dev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    ip: cleanIp,
    status: 'online',
    latencyMs,
    connected: false,
    osLabel: 'Windows 11',
  };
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
