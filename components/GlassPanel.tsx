import type { HTMLAttributes, ReactNode } from "react";

type PaddingSize = "none" | "sm" | "md" | "lg";

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: PaddingSize;
  as?: "div" | "section" | "article" | "aside" | "main";
}

const paddingMap: Record<PaddingSize, string> = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-7",
  lg: "p-6 sm:p-9",
};

/**
 * 밝은 홀로그램 반투명 유리 패널.
 * backdrop-filter 미지원 브라우저에서는 85% 불투명 흰색으로 폴백된다.
 */
export function GlassPanel({
  children,
  padding = "md",
  as: Component = "div",
  className = "",
  ...props
}: GlassPanelProps) {
  return (
    <Component
      className={`glass-panel relative overflow-hidden text-[var(--text-primary)] ${paddingMap[padding]} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
