import type { HTMLAttributes, ReactNode } from "react";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

/**
 * 얇은 외곽선 알약에 고정폭 글꼴(D2Coding)을 쓴 작은 이름표.
 * 절 번호나 "2 / 5" 같은 진행 표시에 사용한다.
 */
export function Tag({ children, className = "", ...props }: TagProps) {
  return (
    <span
      className={`font-code inline-flex items-center justify-center rounded-full border border-[#1E1B3A]/25 bg-white/45 px-3 py-0.5 text-[0.85rem] font-medium leading-snug text-[var(--text-primary)] backdrop-blur-sm ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
