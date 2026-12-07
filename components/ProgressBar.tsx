import type { HTMLAttributes } from "react";

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
}

/**
 * 두꺼운 알약 모양 진행 막대.
 * 채운 부분은 진주빛 그라데이션이며, 끝에 흰 동그라미 손잡이가 표시된다.
 */
export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  className = "",
  ...props
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.min(Math.max(value, 0), safeMax);
  const percent = (clampedValue / safeMax) * 100;

  return (
    <div className={`w-full ${className}`.trim()} {...props}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-2 text-[0.94rem]">
          {label ? (
            <span className="font-bold text-[var(--text-primary)]">
              {label}
            </span>
          ) : (
            <span />
          )}
          {showValue && (
            <span className="font-display font-bold text-[var(--text-primary)]">
              {clampedValue} / {safeMax}
            </span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-label={label ?? "진행률"}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={clampedValue}
        className="relative h-5 w-full overflow-hidden rounded-full border border-white/85 bg-white/55 p-1 shadow-[inset_0_2px_6px_rgba(108,92,180,0.16)] backdrop-blur-sm"
      >
        <div
          className="relative flex h-full items-center justify-end rounded-full transition-[width] duration-300 ease-out shadow-[0_2px_8px_rgba(180,92,255,0.28)]"
          style={{
            width: `${percent}%`,
            minWidth: percent > 0 ? "1.25rem" : "0px",
            background: "var(--pearl-gradient)",
          }}
        >
          {percent > 0 && (
            <span
              aria-hidden="true"
              className="mr-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-white shadow-[0_1px_4px_rgba(30,27,58,0.3)]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
