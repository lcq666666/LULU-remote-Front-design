import React from 'react';
import { Monitor, Plus } from 'lucide-react';

interface EmptyDeviceStateProps {
  variant: 'desktop' | 'mobile';
  onAddFirstDevice: () => void;
}

export const EmptyDeviceState: React.FC<EmptyDeviceStateProps> = ({
  variant,
  onAddFirstDevice,
}) => {
  const isMobile = variant === 'mobile';

  return (
    <div
      data-testid="empty-device-state"
      className={`flex flex-col items-center justify-center border border-[#E2E8F0] bg-white text-center dark:border-[#30363D] dark:bg-[#161B22] ${
        isMobile
          ? 'mt-4 rounded-[14px] px-6 py-12'
          : 'max-w-[540px] rounded-[10px] px-8 py-12'
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] text-[#64748B] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#8B949E]">
        <Monitor className="h-5 w-5" aria-hidden="true" />
      </div>

      <h2 className="mt-4 text-[16px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
        还没有添加远程电脑
      </h2>
      <p className="mt-1.5 max-w-[300px] text-[13px] leading-relaxed text-[#64748B] dark:text-[#8B949E]">
        输入局域网或 Tailscale 组网地址完成配对，即可随时一键进入桌面。
      </p>

      <button
        type="button"
        onClick={onAddFirstDevice}
        className={`mt-5 inline-flex items-center justify-center gap-1.5 bg-[#2563EB] font-medium text-white transition-colors hover:bg-[#1D4ED8] active:scale-[0.99] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] cursor-pointer whitespace-nowrap ${
          isMobile
            ? 'h-[42px] rounded-full px-6 text-[14px]'
            : 'h-9 rounded-[7px] px-4 text-[13px]'
        }`}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>添加第一台电脑</span>
      </button>
    </div>
  );
};
