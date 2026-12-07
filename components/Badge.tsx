import type { HTMLAttributes, ReactNode } from "react";

export type BadgeColor = "green" | "blue" | "yellow" | "pink" | "gray";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  color?: BadgeColor;
}

const colorMap: Record<BadgeColor, string> = {
  green: "bg-[var(--status-green)] text-[#1E1B3A]",
  blue: "bg-[var(--status-blue)] text-[#1E1B3A]",
  yellow: "bg-[var(--status-yellow)] text-[#1E1B3A]",
  pink: "bg-[var(--status-pink)] text-[#1E1B3A]",
  gray: "bg-[var(--status-gray)] text-[#1E1B3A]",
};

/**
 * 상태색 단색 알약 배지.
 * 모든 배경색 위에서 4.5:1 이상의 명도 대비를 확보하기 위해 진한 글씨(#1E1B3A)를 사용한다.
 */
export function Badge({
  children,
  color = "blue",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-1 rounded-full px-3.5 py-1 text-[0.88rem] font-bold leading-none tracking-tight shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] ${colorMap[color]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
