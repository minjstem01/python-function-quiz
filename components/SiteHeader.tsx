"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlassPanel } from "@/components/GlassPanel";

const navItems = [
  { href: "/learn", label: "함수 배우기" },
  { href: "/quiz", label: "퀴즈 풀기" },
];

/**
 * 모든 페이지 상단에 떠 있는 유리 알약 모양의 공통 메뉴 막대.
 * 좁은 화면에서는 ☰ 버튼으로 접히며, 현재 페이지 링크는 흰 알약으로 강조된다.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname === `${href}/`;

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-5xl px-4 sm:top-4 sm:px-6">
      <GlassPanel
        padding="none"
        className="!rounded-full px-4 py-2.5 sm:px-6 sm:py-3"
      >
        <nav
          aria-label="주 메뉴"
          className="flex items-center justify-between gap-4"
        >
          {/* 왼쪽: 사이트 이름 + ✦ 반짝임 장식 */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="font-display inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[1.05rem] font-bold tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3D8BFF]"
          >
            <span>Python 함수</span>
            <span
              aria-hidden="true"
              className="sparkle-twinkle text-[0.95em] text-[#8F6CE8]"
            >
              ✦
            </span>
          </Link>

          {/* 오른쪽: 데스크톱 메뉴 */}
          <div className="hidden items-center gap-2 sm:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-1.5 text-[0.95rem] font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3D8BFF] ${
                    active
                      ? "bg-white text-[var(--text-primary)] shadow-[0_4px_14px_rgba(108,92,180,0.18)]"
                      : "text-[var(--text-secondary)] hover:bg-white/55 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* 모바일 ☰ 메뉴 버튼 */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/60 text-lg font-bold text-[var(--text-primary)] transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3D8BFF] sm:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>
      </GlassPanel>

      {/* 모바일 접힘 메뉴 */}
      {menuOpen && (
        <GlassPanel
          id="mobile-nav-menu"
          padding="sm"
          className="mt-2 sm:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2.5 text-center text-[0.98rem] font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3D8BFF] ${
                    active
                      ? "bg-white text-[var(--text-primary)] shadow-[0_4px_14px_rgba(108,92,180,0.18)]"
                      : "text-[var(--text-primary)] hover:bg-white/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </GlassPanel>
      )}
    </header>
  );
}
