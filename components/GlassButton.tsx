import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type GlassButtonProps = ButtonAsButton | ButtonAsLink;

const sizeMap: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[0.94rem]",
  md: "px-6 py-3 text-[1rem]",
  lg: "px-8 py-3.5 text-[1.06rem]",
};

/**
 * 알약 모양 리퀴드 글라스 버튼.
 * href가 주어지면 next/link로 렌더링되어 정적 배포(basePath 포함)에서도 안전하게 이동한다.
 */
export function GlassButton({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  ...rest
}: GlassButtonProps) {
  const baseClasses =
    "relative inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-tight select-none cursor-pointer transition-all duration-200 active:scale-[0.97] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3D8BFF]";

  const variantClasses =
    variant === "primary"
      ? [
          "text-white bg-[#14172E]/90 backdrop-blur-md",
          "border border-[#38E1FF]/45",
          "shadow-[0_0_0_1px_rgba(180,92,255,0.35),0_8px_22px_-4px_rgba(56,225,255,0.35),0_6px_18px_-4px_rgba(180,92,255,0.32),inset_0_1px_0_rgba(255,255,255,0.35)]",
          "hover:bg-[#1A1F3D]/95 hover:border-[#38E1FF]/80 hover:shadow-[0_0_0_1px_rgba(180,92,255,0.65),0_10px_28px_-2px_rgba(56,225,255,0.52),0_8px_24px_-2px_rgba(180,92,255,0.48),inset_0_1px_0_rgba(255,255,255,0.5)]",
        ].join(" ")
      : [
          "text-[var(--text-primary)] bg-white/55 backdrop-blur-md",
          "border border-white/85",
          "shadow-[0_6px_18px_-4px_rgba(108,92,180,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]",
          "hover:bg-white/75 hover:border-white hover:shadow-[0_8px_24px_-4px_rgba(168,230,255,0.55),0_4px_14px_-2px_rgba(201,184,255,0.45),inset_0_1px_0_rgba(255,255,255,1)]",
        ].join(" ");

  const combinedClasses = `${baseClasses} ${sizeMap[size]} ${variantClasses} ${fullWidth ? "w-full" : ""} ${className}`.trim();

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkProps } = rest;
    return (
      <Link href={href} className={combinedClasses} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as ButtonAsButton;
  return (
    <button type={type} className={combinedClasses} {...buttonProps}>
      {children}
    </button>
  );
}
