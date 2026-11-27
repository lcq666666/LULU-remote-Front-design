import React from 'react';
import { CheckCircle2, Loader2, RefreshCw } from 'lucide-react';
import type {
  DiagnosticCheckItem,
  FrameRateOption,
  QualityPresetId,
  ThemeMode,
} from '../types';
import { FRAME_RATE_OPTIONS, QUALITY_PRESETS } from '../utils/devices';

interface ConnectionSettingsViewProps {
  variant: 'desktop' | 'mobile';
  diagnostics: DiagnosticCheckItem[];
  isCheckingDiagnostics: boolean;
  onRecheckDiagnostics: () => void;
  qualityPreset: QualityPresetId;
  onQualityPresetChange: (preset: QualityPresetId) => void;
  fps: FrameRateOption;
  onFpsChange: (fps: FrameRateOption) => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

export const ConnectionSettingsView: React.FC<ConnectionSettingsViewProps> = ({
  variant,
  diagnostics,
  isCheckingDiagnostics,
  onRecheckDiagnostics,
  qualityPreset,
  onQualityPresetChange,
  fps,
  onFpsChange,
  theme,
  onThemeChange,
}) => {
  const isMobile = variant === 'mobile';

  return (
    <div className={isMobile ? 'space-y-3.5' : 'max-w-[740px] space-y-5'}>
      {!isMobile && (
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F0F6FC]">
            连接设置
          </h1>
          <p className="mt-1 text-[13px] text-[#64748B] dark:text-[#8B949E]">
            检查远程组件与组网状态，配置默认串流参数。
          </p>
        </div>
      )}

      {/* Diagnostics & Mesh Network Checklist Card */}
      <section
        aria-label="组件与组网检查清单"
        className={`border border-[#E2E8F0] bg-white dark:border-[#30363D] dark:bg-[#161B22] ${
          isMobile ? 'rounded-[14px]' : 'rounded-[10px]'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#21262D] ${
            isMobile ? 'px-4 py-3.5' : 'px-5 py-3.5'
          }`}
        >
          <div className="min-w-0">
            <h2
              className={`font-semibold text-[#0F172A] dark:text-[#F0F6FC] ${
                isMobile ? 'text-[15px]' : 'text-[14px]'
              }`}
            >
              组件与组网检查
            </h2>
            <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#8B949E]">
              实时核验虚拟内网与串流客户端连通性
            </p>
          </div>

          <button
            type="button"
            disabled={isCheckingDiagnostics}
            onClick={onRecheckDiagnostics}
            className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-[#CBD5E1] px-3 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#94A3B8] hover:bg-[#F1F5F9] disabled:opacity-65 dark:border-[#30363D] dark:text-[#E6EDF3] dark:hover:border-[#484F58] dark:hover:bg-[#21262D] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isCheckingDiagnostics ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isCheckingDiagnostics ? '检测中…' : '重新检测'}</span>
          </button>
        </div>

        <div className="divide-y divide-[#E2E8F0] dark:divide-[#21262D]">
          {diagnostics.map((item) => {
            const checking = item.status === 'checking' || isCheckingDiagnostics;
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 ${
                  isMobile ? 'px-4 py-3.5' : 'px-5 py-3.5'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 font-mono tabular-nums text-[12px] text-[#64748B] dark:text-[#8B949E] truncate">
                    {checking ? '正在探测节点与本地组件状态…' : item.detail}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-md border border-[#DCFCE7] bg-[#F0FDF4] px-2.5 py-1 text-[12px] font-medium text-[#15803D] dark:border-[#22C55E]/25 dark:bg-[#22C55E]/10 dark:text-[#22C55E] whitespace-nowrap shrink-0">
                  {checking ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                      <span>检测中</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.statusLabel}</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stream Defaults & Appearance Card */}
      <section
        aria-label="串流与界面偏好"
        className={`divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white dark:divide-[#21262D] dark:border-[#30363D] dark:bg-[#161B22] ${
          isMobile ? 'rounded-[14px]' : 'rounded-[10px]'
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-3 ${
            isMobile ? 'p-4' : 'px-5 py-3.5'
          }`}
        >
          <div>
            <p className="text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
              默认画质预设
            </p>
            <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#8B949E]">
              同步应用到所有桌面连接
            </p>
          </div>
          <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F6F8FA] p-0.5 dark:border-[#30363D] dark:bg-[#0D1117]">
            {QUALITY_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onQualityPresetChange(preset.id)}
                className={`h-7 rounded-md px-2.5 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  qualityPreset === preset.id
                    ? 'bg-[#2563EB] text-white dark:bg-[#2E4268] dark:text-[#F0F6FC]'
                    : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:text-[#E6EDF3]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`flex flex-wrap items-center justify-between gap-3 ${
            isMobile ? 'p-4' : 'px-5 py-3.5'
          }`}
        >
          <div>
            <p className="text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
              目标帧率上限
            </p>
            <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#8B949E]">
              高刷新率模式需被控端显卡支持
            </p>
          </div>
          <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F6F8FA] p-0.5 dark:border-[#30363D] dark:bg-[#0D1117]">
            {FRAME_RATE_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onFpsChange(opt)}
                className={`h-7 rounded-md px-2.5 font-mono tabular-nums text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  fps === opt
                    ? 'bg-[#2563EB] text-white dark:bg-[#2E4268] dark:text-[#F0F6FC]'
                    : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#8B949E] dark:hover:text-[#E6EDF3]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`flex flex-wrap items-center justify-between gap-3 ${
            isMobile ? 'p-4' : 'px-5 py-3.5'
          }`}
        >
          <div>
            <p className="text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC]">
              界面外观
            </p>
            <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#8B949E]">
              切换深色或浅色客户端主题
            </p>
          </div>
          <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F6F8FA] p-0.5 dark:border-[#30363D] dark:bg-[#0D1117]">
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              className={`h-7 rounded-md px-3 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                theme === 'dark'
                  ? 'bg-[#2E4268] text-[#F0F6FC]'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              深色
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              className={`h-7 rounded-md px-3 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                theme === 'light'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#8B949E] hover:text-[#E6EDF3]'
              }`}
            >
              浅色
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
