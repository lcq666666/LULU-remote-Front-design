import React from 'react';
import { Inbox, Monitor, Moon, Smartphone, Sun } from 'lucide-react';
import type { ThemeMode, ViewportMode } from '../types';

interface PreviewTopBarProps {
  viewport: ViewportMode;
  onViewportChange: (viewport: ViewportMode) => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  showEmptyDemo: boolean;
  onToggleEmptyDemo: () => void;
}

export const PreviewTopBar: React.FC<PreviewTopBarProps> = ({
  viewport,
  onViewportChange,
  theme,
  onThemeChange,
  showEmptyDemo,
  onToggleEmptyDemo,
}) => {
  return (
    <header
      aria-label="原型预览切换栏"
      className="h-9 w-full shrink-0 border-b border-[#E2E8F0] bg-[#EEF2F6] px-4 text-[#334155] dark:border-[#21262D] dark:bg-[#07090D] dark:text-[#94A3B8] flex items-center justify-between gap-4 select-none z-40"
    >
      <div className="flex items-center gap-2 text-[12px] font-medium text-[#64748B] dark:text-[#8B949E] whitespace-nowrap shrink-0">
        <span>原型预览</span>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto">
        {/* Device Perspective Segmented Switch */}
        <div
          role="group"
          aria-label="设备视角切换"
          className="inline-flex items-center rounded-md border border-[#CBD5E1] bg-[#E2E8F0]/70 p-0.5 dark:border-[#30363D] dark:bg-[#161B22]"
        >
          <button
            type="button"
            onClick={() => onViewportChange('windows')}
            aria-pressed={viewport === 'windows'}
            className={`inline-flex items-center gap-1.5 rounded-[5px] px-2.5 h-6 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewport === 'windows'
                ? 'bg-white text-[#0F172A] shadow-xs dark:bg-[#2A3F66] dark:text-[#F0F6FC]'
                : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Windows 桌面端</span>
          </button>
          <button
            type="button"
            onClick={() => onViewportChange('android')}
            aria-pressed={viewport === 'android'}
            className={`inline-flex items-center gap-1.5 rounded-[5px] px-2.5 h-6 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewport === 'android'
                ? 'bg-white text-[#0F172A] shadow-xs dark:bg-[#2A3F66] dark:text-[#F0F6FC]'
                : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Android 手机端</span>
          </button>
        </div>

        <span
          aria-hidden="true"
          className="h-3.5 w-px bg-[#CBD5E1] dark:bg-[#30363D] shrink-0"
        />

        {/* Theme Mode Segmented Switch */}
        <div
          role="group"
          aria-label="主题模式切换"
          className="inline-flex items-center rounded-md border border-[#CBD5E1] bg-[#E2E8F0]/70 p-0.5 dark:border-[#30363D] dark:bg-[#161B22]"
        >
          <button
            type="button"
            onClick={() => onThemeChange('dark')}
            aria-pressed={theme === 'dark'}
            className={`inline-flex items-center gap-1.5 rounded-[5px] px-2.5 h-6 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              theme === 'dark'
                ? 'bg-white text-[#0F172A] shadow-xs dark:bg-[#2A3F66] dark:text-[#F0F6FC]'
                : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>深色模式</span>
          </button>
          <button
            type="button"
            onClick={() => onThemeChange('light')}
            aria-pressed={theme === 'light'}
            className={`inline-flex items-center gap-1.5 rounded-[5px] px-2.5 h-6 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              theme === 'light'
                ? 'bg-white text-[#0F172A] shadow-xs dark:bg-[#2A3F66] dark:text-[#F0F6FC]'
                : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            <span>浅色模式</span>
          </button>
        </div>

        <span
          aria-hidden="true"
          className="h-3.5 w-px bg-[#CBD5E1] dark:bg-[#30363D] shrink-0"
        />

        {/* Empty State Demo Toggle */}
        <button
          type="button"
          onClick={onToggleEmptyDemo}
          aria-pressed={showEmptyDemo}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 h-[26px] text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            showEmptyDemo
              ? 'border-[#2563EB]/50 bg-[#2563EB] text-white dark:border-[#3B82F6]/60 dark:bg-[#2A3F66] dark:text-[#F0F6FC]'
              : 'border-[#CBD5E1] bg-[#E2E8F0]/60 text-[#475569] hover:text-[#0F172A] dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#94A3B8] dark:hover:text-[#E6EDF3]'
          }`}
        >
          <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
          <span>切换空状态</span>
        </button>
      </div>

      <div className="hidden md:block text-[11px] font-mono tabular-nums text-[#94A3B8] dark:text-[#64748B] whitespace-nowrap shrink-0">
        {viewport === 'windows' ? 'Windows · Desktop' : 'Android · 390×844'}
      </div>
    </header>
  );
};
