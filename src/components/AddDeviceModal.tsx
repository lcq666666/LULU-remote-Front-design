import React, { useEffect, useRef, useState } from 'react';
import { Monitor, X } from 'lucide-react';
import type { RemoteDevice } from '../types';
import { DEFAULT_PORT, validateDeviceInput } from '../utils/devices';

interface AddDeviceModalProps {
  open: boolean;
  editingDevice: RemoteDevice | null;
  existingDevices: RemoteDevice[];
  onClose: () => void;
  onSaveDevice: (payload: {
    id?: string;
    name: string;
    ip: string;
    port: number;
  }) => void;
}

export const AddDeviceModal: React.FC<AddDeviceModalProps> = ({
  open,
  editingDevice,
  existingDevices,
  onClose,
  onSaveDevice,
}) => {
  const [name, setName] = useState('');
  const [ip, setIp] = useState('');
  const [port, setPort] = useState(String(DEFAULT_PORT));
  const [nameError, setNameError] = useState<string | undefined>();
  const [ipError, setIpError] = useState<string | undefined>();
  const [portError, setPortError] = useState<string | undefined>();
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (editingDevice) {
      setName(editingDevice.name);
      setIp(editingDevice.ip);
      setPort(String(editingDevice.port));
    } else {
      setName('');
      setIp('');
      setPort(String(DEFAULT_PORT));
    }
    setNameError(undefined);
    setIpError(undefined);
    setPortError(undefined);

    const frame = requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, editingDevice, onClose]);

  if (!open) return null;

  const isEdit = Boolean(editingDevice);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateDeviceInput(
      name,
      ip,
      existingDevices,
      port,
      editingDevice?.id
    );
    if (!validation.valid) {
      setNameError(validation.nameError);
      setIpError(validation.ipError);
      setPortError(validation.portError);
      return;
    }
    onSaveDevice({
      id: editingDevice?.id,
      name: name.trim(),
      ip: ip.trim(),
      port: Number(port.trim()),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-device-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[400px] rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xl dark:border-[#30363D] dark:bg-[#161B22]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              <Monitor className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2
              id="add-device-title"
              className="text-[16px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]"
            >
              {isEdit ? '编辑电脑' : '添加电脑'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭弹窗"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:bg-[#21262D] dark:hover:text-[#F0F6FC] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label
              htmlFor="device-name-input"
              className="block text-[13px] font-medium text-[#334155] dark:text-[#C9D1D9]"
            >
              电脑名称
            </label>
            <input
              ref={nameInputRef}
              id="device-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError(undefined);
              }}
              placeholder="例如：实验室主机"
              className="mt-1.5 h-9 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F0F6FC] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6]"
            />
            {nameError && (
              <p className="mt-1 text-[12px] text-[#DC2626] dark:text-[#F87171]">
                {nameError}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label
                htmlFor="device-ip-input"
                className="block text-[13px] font-medium text-[#334155] dark:text-[#C9D1D9]"
              >
                组网 / 局域网地址
              </label>
              <input
                id="device-ip-input"
                type="text"
                value={ip}
                onChange={(e) => {
                  setIp(e.target.value);
                  if (ipError) setIpError(undefined);
                }}
                placeholder="100.64.30.9"
                className="mt-1.5 h-9 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 font-mono tabular-nums text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F0F6FC] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6]"
              />
              {ipError && (
                <p className="mt-1 text-[12px] text-[#DC2626] dark:text-[#F87171]">
                  {ipError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="device-port-input"
                className="block text-[13px] font-medium text-[#334155] dark:text-[#C9D1D9]"
              >
                端口
              </label>
              <input
                id="device-port-input"
                type="text"
                inputMode="numeric"
                value={port}
                onChange={(e) => {
                  setPort(e.target.value);
                  if (portError) setPortError(undefined);
                }}
                placeholder="47989"
                className="mt-1.5 h-9 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 font-mono tabular-nums text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F0F6FC] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6]"
              />
              {portError && (
                <p className="mt-1 text-[12px] text-[#DC2626] dark:text-[#F87171]">
                  {portError}
                </p>
              )}
            </div>
          </div>

          {!isEdit && (
            <p className="text-[12px] text-[#64748B] dark:text-[#8B949E]">
              添加后点击卡片「首次连接」即可获取 4 位 PIN 码完成主机配对。
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-lg border border-[#CBD5E1] px-4 text-[13px] font-medium text-[#334155] hover:bg-[#F1F5F9] dark:border-[#30363D] dark:text-[#C9D1D9] dark:hover:bg-[#21262D] cursor-pointer whitespace-nowrap"
            >
              取消
            </button>
            <button
              type="submit"
              className="h-9 rounded-lg bg-[#2563EB] px-4 text-[13px] font-medium text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] cursor-pointer whitespace-nowrap"
            >
              {isEdit ? '保存修改' : '确认添加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
