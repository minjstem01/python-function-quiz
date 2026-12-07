import type { HTMLAttributes, ReactNode } from "react";

export interface CodePanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  title?: string;
  headerRight?: ReactNode;
}

/**
 * 코드 상자와 애니메이션 무대에 쓰는 어두운 유리 패널.
 * 바탕 #0F1324, 가장자리를 따라 하늘색(#38E1FF)과 보라(#B45CFF) 네온 빛이 번진다.
 */
export function CodePanel({
  children,
  title,
  headerRight,
  className = "",
  ...props
}: CodePanelProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] border border-[#38E1FF]/45 bg-[#0F1324] text-[#F4F3FA] shadow-[0_0_0_1px_rgba(180,92,255,0.35),0_14px_34px_-6px_rgba(56,225,255,0.28),0_10px_28px_-6px_rgba(180,92,255,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] ${className}`.trim()}
      {...props}
    >
      {(title || headerRight) && (
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2 min-w-0">
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-1.5 shrink-0"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#F06EB6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#EEF25C]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#34D46A]" />
            </span>
            {title && (
              <span className="font-code truncate text-[0.85rem] text-[#C9B8FF]">
                {title}
              </span>
            )}
          </div>
          {headerRight && <div className="shrink-0">{headerRight}</div>}
        </div>
      )}

      <div className="font-code overflow-x-auto p-4 text-[0.94rem] leading-[1.7] sm:p-6">
        {children}
      </div>
    </div>
  );
}
