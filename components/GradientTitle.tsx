import type { HTMLAttributes, ReactNode } from "react";

export interface GradientTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  sparkle?: boolean;
  size?: "md" | "lg" | "xl";
}

const sizeMap = {
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl sm:text-4xl",
  xl: "text-4xl sm:text-5xl",
};

/**
 * 큰 제목용 진주빛·크롬 3D 글자.
 * 무지개 진주빛 그라데이션에 위쪽 광택과 아래쪽 부드러운 그림자를 더하고,
 * 옆에 ✦ 반짝임 장식을 선택적으로 달 수 있다.
 */
export function GradientTitle({
  children,
  as: Component = "h1",
  sparkle = true,
  size = "lg",
  className = "",
  ...props
}: GradientTitleProps) {
  return (
    <Component
      className={`font-display inline-flex flex-wrap items-center gap-2 font-bold tracking-tight ${sizeMap[size]} ${className}`.trim()}
      {...props}
    >
      <span
        className="relative inline-block bg-clip-text text-transparent"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #FFFFFF 0%, #F7B5D6 28%, #8F6CE8 62%, #3D8BFF 100%)",
          WebkitTextStroke: "0.75px rgba(30, 27, 58, 0.28)",
          filter:
            "drop-shadow(0 -1px 0 rgba(255, 255, 255, 0.9)) drop-shadow(0 4px 8px rgba(45, 36, 94, 0.26))",
        }}
      >
        {children}
      </span>
      {sparkle && (
        <span
          aria-hidden="true"
          className="sparkle-twinkle inline-block select-none text-[0.78em] text-[#8F6CE8] drop-shadow-[0_0_8px_rgba(168,230,255,0.9)]"
        >
          ✦
        </span>
      )}
    </Component>
  );
}
