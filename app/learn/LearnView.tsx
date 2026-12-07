"use client";

import { useEffect, useState } from "react";
import { AnimationStage } from "@/components/AnimationStage";
import { Badge } from "@/components/Badge";
import { CodePanel } from "@/components/CodePanel";
import { GlassButton } from "@/components/GlassButton";
import { GlassPanel } from "@/components/GlassPanel";
import { GradientTitle } from "@/components/GradientTitle";
import { Tag } from "@/components/Tag";
import { getAnimationScene } from "@/data/scenes";
import type {
  AccordionItem,
  CallStaircase,
  DiagonalFlow,
  LearnBlock,
  LearnSection,
  MemoryRow,
  TableRow,
} from "@/data/learn";

interface LearnViewProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  sections: LearnSection[];
}

function CodeWithOutput({
  title,
  code,
  output,
  isError,
  staircase,
  diagonalFlow,
}: {
  title?: string;
  code: string;
  output?: string;
  isError?: boolean;
  staircase?: CallStaircase;
  diagonalFlow?: DiagonalFlow;
}) {
  const lines = code.split("\n");

  const codeAndOutput = (
    <div className="flex min-w-0 flex-col gap-3">
      <CodePanel title={title}>
        <div className="min-w-max">
          {lines.map((line, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="w-6 shrink-0 select-none text-right text-[0.82rem] text-[#A6A3B8]/55"
              >
                {idx + 1}
              </span>
              <span className="whitespace-pre text-[#F4F3FA]">
                {line.length > 0 ? line : " "}
              </span>
            </div>
          ))}
        </div>
      </CodePanel>

      {output !== undefined && (
        <div className="rounded-[18px] border border-[#38E1FF]/25 bg-[#0F1324]/92 px-4 py-3 text-[#F4F3FA] shadow-[0_6px_20px_-6px_rgba(15,19,36,0.35)] sm:px-5">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="font-code text-[0.78rem] font-bold tracking-wide text-[#A8E6FF]">
              출력
            </span>
          </div>
          <pre
            className={`font-code overflow-x-auto whitespace-pre text-[0.92rem] leading-[1.65] ${
              isError ? "font-bold text-[var(--status-pink)]" : "text-[#F4F3FA]"
            }`}
          >
            {output}
          </pre>
        </div>
      )}
    </div>
  );

  if (!staircase && !diagonalFlow) {
    return codeAndOutput;
  }

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:items-start">
      {codeAndOutput}
      {staircase && <StaircasePanel staircase={staircase} />}
      {diagonalFlow && <DiagonalFlowPanel flow={diagonalFlow} />}
    </div>
  );
}

function DiagonalFlowPanel({ flow }: { flow: DiagonalFlow }) {
  return (
    <div className="rounded-[20px] border border-white/85 bg-white/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[0.88rem] font-bold text-[var(--text-primary)]">
          {flow.title}
        </span>
        <Tag>공식</Tag>
      </div>

      <div className="flex flex-col gap-1.5">
        {flow.lines.map((line, idx) => (
          <div key={line.note} className="flex flex-col">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-white/90 bg-white/80 px-3 py-2 shadow-sm">
              <div className="font-code flex items-center gap-2 text-[0.9rem] font-bold text-[var(--text-primary)]">
                <span className="rounded-md bg-[#C9B8FF]/30 px-2 py-0.5">
                  {line.left}
                </span>
                <span className="text-[#8F6CE8]">=</span>
                <span className="rounded-md bg-[#A8E6FF]/35 px-2 py-0.5">
                  {line.right}
                </span>
              </div>
              <span className="text-[0.8rem] font-bold text-[var(--text-secondary)]">
                {line.note}
              </span>
            </div>

            {idx < flow.lines.length - 1 && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center py-0.5 text-[1rem] font-bold text-[#3D8BFF]"
              >
                <span className="font-code">↘</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function StaircasePanel({ staircase }: { staircase: CallStaircase }) {
  return (
    <div className="rounded-[20px] border border-white/85 bg-white/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[0.88rem] font-bold text-[var(--text-primary)]">
          호출 순서 계단
        </span>
        <Tag>실행 흐름</Tag>
      </div>

      <div className="flex flex-col gap-2">
        {staircase.calls.map((step, idx) => (
          <div
            key={`call-${step}`}
            className="flex items-center gap-2"
            style={{ paddingLeft: `${idx * 14}px` }}
          >
            <span
              aria-hidden="true"
              className="font-code text-[0.82rem] font-bold text-[#3D8BFF]"
            >
              {idx === staircase.calls.length - 1 ? "↘" : "→"}
            </span>
            <span className="font-code rounded-full border border-white/90 bg-white/85 px-3 py-1 text-[0.84rem] font-medium text-[var(--text-primary)] shadow-sm">
              {step}
            </span>
          </div>
        ))}

        <div className="my-1 border-t border-dashed border-[#5B5778]/25" />

        {staircase.returns.map((step, idx) => {
          const indentLevel = staircase.returns.length - 1 - idx;
          return (
            <div
              key={`return-${step}`}
              className="flex items-center gap-2"
              style={{ paddingLeft: `${indentLevel * 14}px` }}
            >
              <span
                aria-hidden="true"
                className="font-code text-[0.82rem] font-bold text-[#8F6CE8]"
              >
                {idx === staircase.returns.length - 1 ? "↗" : "→"}
              </span>
              <span className="font-code rounded-full border border-[#C9B8FF]/70 bg-[#C9B8FF]/25 px-3 py-1 text-[0.84rem] font-medium text-[var(--text-primary)]">
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MemoryDiagram({
  rows,
  caption,
}: {
  rows: MemoryRow[];
  caption: string;
}) {
  return (
    <div className="rounded-[20px] border border-white/85 bg-white/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md sm:p-5">
      <div className="flex flex-col gap-3">
        {rows.map((row) => (
          <div
            key={row.variable}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            {/* 변수 상자 */}
            <div className="flex min-w-[74px] items-center justify-center rounded-xl border border-[#C9B8FF] bg-white/90 px-3.5 py-2 shadow-sm">
              <span className="font-code text-[0.95rem] font-bold text-[var(--text-primary)]">
                {row.variable}
              </span>
            </div>

            {/* 화살표 */}
            <div
              aria-hidden="true"
              className="flex items-center gap-1 text-[#8F6CE8]"
            >
              <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#C9B8FF] to-[#3D8BFF] sm:w-10" />
              <span className="font-code text-base font-bold leading-none">
                →
              </span>
            </div>

            {/* 메모리 칸 [주소 | 값] */}
            <div className="font-code inline-flex overflow-hidden rounded-xl border border-[#3D8BFF]/35 bg-white/90 shadow-sm">
              <span className="border-r border-[#3D8BFF]/25 bg-[#A8E6FF]/30 px-3 py-2 text-[0.88rem] font-medium text-[var(--text-secondary)]">
                {row.address}
              </span>
              <span className="px-4 py-2 text-[0.95rem] font-bold text-[var(--text-primary)]">
                {row.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[0.82rem] text-[var(--text-secondary)]">
        * {caption}
      </p>
    </div>
  );
}

function DataTable({
  heading,
  columns,
  rows,
  firstColStyle = "default",
}: {
  heading?: string;
  columns: string[];
  rows: TableRow[];
  firstColStyle?: "default" | "pinkCodeBadge";
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {heading && (
        <h3 className="text-[1.04rem] font-bold text-[var(--text-primary)]">
          {heading}
        </h3>
      )}
      <div className="overflow-x-auto rounded-[20px] border border-white/85 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
        <table className="w-full min-w-[540px] border-collapse text-left text-[0.92rem]">
          <thead>
            <tr className="border-b border-[#1E1B3A]/10 bg-white/60">
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 font-bold text-[var(--text-primary)]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="border-b border-[#1E1B3A]/8 last:border-b-0"
              >
                {row.cells.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className="px-4 py-3 align-top leading-[1.6] text-[var(--text-primary)]"
                  >
                    {cellIdx === 0 && firstColStyle === "pinkCodeBadge" ? (
                      <Badge
                        color="pink"
                        className="font-code rounded-xl px-3 py-1.5 text-left text-[0.82rem] leading-snug"
                      >
                        {cell}
                      </Badge>
                    ) : cellIdx === 0 ? (
                      <span className="font-bold text-[var(--text-primary)]">
                        {cell}
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AccordionList({ items }: { items: AccordionItem[] }) {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, idx) => {
        const isOpen = Boolean(openIndices[idx]);
        return (
          <div
            key={item.title}
            className="overflow-hidden rounded-[20px] border border-white/85 bg-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => toggleItem(idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/55 sm:px-5"
            >
              <div className="flex items-center gap-2.5">
                <Tag>{idx + 1}</Tag>
                <span className="font-bold text-[var(--text-primary)]">
                  {item.title}
                </span>
              </div>
              <Tag className="shrink-0 bg-white/75 text-[0.8rem]">
                {isOpen ? "접기 ▲" : "펼치기 ▼"}
              </Tag>
            </button>

            {isOpen && (
              <div className="flex flex-col gap-4 border-t border-white/75 px-4 py-4 sm:px-5">
                {item.description && (
                  <p className="leading-[1.7] text-[var(--text-primary)]">
                    {item.description}
                  </p>
                )}
                {item.code && (
                  <CodeWithOutput
                    title={item.title}
                    code={item.code}
                    output={item.output}
                    isError={item.isError}
                  />
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function renderBlock(block: LearnBlock, index: number) {
  switch (block.type) {
    case "text":
      return (
        <div key={index} className="flex flex-col gap-2">
          {block.heading && (
            <h3 className="text-[1.04rem] font-bold text-[var(--text-primary)]">
              {block.heading}
            </h3>
          )}
          {block.items.length > 0 && (
            <ul className="flex flex-col gap-2 pl-5 text-[var(--text-primary)]">
              {block.items.map((item, idx) => (
                <li key={idx} className="list-disc leading-[1.75]">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case "pills":
      return (
        <div key={index} className="flex flex-col gap-2.5">
          {block.heading && (
            <h3 className="text-[1.04rem] font-bold text-[var(--text-primary)]">
              {block.heading}
            </h3>
          )}
          <div className="flex flex-wrap gap-2">
            {block.items.map((item) => (
              <Tag key={item} className="bg-white/75 px-3.5 py-1 text-[0.88rem]">
                {item}
              </Tag>
            ))}
          </div>
        </div>
      );

    case "code":
      return (
        <CodeWithOutput
          key={index}
          title={block.title}
          code={block.code}
          output={block.output}
          isError={block.isError}
          staircase={block.staircase}
          diagonalFlow={block.diagonalFlow}
        />
      );

    case "memoryDiagram":
      return (
        <MemoryDiagram
          key={index}
          rows={block.rows}
          caption={block.caption}
        />
      );

    case "table":
      return (
        <DataTable
          key={index}
          heading={block.heading}
          columns={block.columns}
          rows={block.rows}
          firstColStyle={block.firstColStyle}
        />
      );

    case "accordion":
      return <AccordionList key={index} items={block.items} />;

    case "animation": {
      const scene = getAnimationScene(block.sceneId);
      if (!scene) return null;
      return <AnimationStage key={index} scene={scene} />;
    }
  }
}

export function LearnView({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  sections,
}: LearnViewProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const handleSelectSection = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      {/* 상단 제목 */}
      <header className="mb-6 flex flex-col gap-2.5 sm:mb-8">
        <GradientTitle as="h1" size="xl">
          {title}
        </GradientTitle>
        <p className="text-[1.02rem] text-[var(--text-secondary)]">
          {subtitle}
        </p>
      </header>

      {/* 모바일 가로 스크롤 목차 (Tag 줄) */}
      <nav
        aria-label="학습 절 목차"
        className="mb-6 flex items-center gap-2 overflow-x-auto pb-2 lg:hidden"
      >
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleSelectSection(section.id)}
              className="shrink-0 cursor-pointer"
            >
              <Tag
                className={
                  isActive
                    ? "border-white bg-white/95 font-bold text-[var(--text-primary)] shadow-sm"
                    : "bg-white/40 text-[var(--text-secondary)] hover:bg-white/65"
                }
              >
                {section.tag} · {section.title}
              </Tag>
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        {/* 데스크톱 왼쪽 고정 목차 */}
        <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-24">
          <GlassPanel padding="sm" as="div">
            <div className="mb-3 px-2 text-[0.85rem] font-bold tracking-wide text-[var(--text-secondary)]">
              목차
            </div>
            <nav aria-label="데스크톱 절 목차" className="flex flex-col gap-1.5">
              {sections.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleSelectSection(section.id)}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-full px-3.5 py-2 text-left text-[0.92rem] transition-all duration-150 ${
                      isActive
                        ? "border border-white bg-white/95 font-bold text-[var(--text-primary)] shadow-sm"
                        : "text-[var(--text-secondary)] hover:bg-white/45 hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="font-code shrink-0 text-[0.8rem] font-bold text-[#8F6CE8]">
                      {section.tag}
                    </span>
                    <span className="truncate">{section.title}</span>
                  </button>
                );
              })}
            </nav>
          </GlassPanel>
        </aside>

        {/* 본문 절 목록 */}
        <div className="flex min-w-0 flex-1 flex-col gap-6 sm:gap-8">
          {sections.map((section) => (
            <GlassPanel
              key={section.id}
              id={section.id}
              as="section"
              padding="lg"
              className="scroll-mt-24"
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Tag>{section.tag}</Tag>
                  <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {section.title}
                  </h2>
                </div>

                {section.blocks.map((block, index) =>
                  renderBlock(block, index)
                )}

                {/* 기억하기 상자 */}
                {section.remember && (
                  <div className="flex items-start gap-3 rounded-2xl border border-white/85 bg-[#C9B8FF]/25 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md sm:px-5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[1.05rem] text-[#8F6CE8]"
                    >
                      ✦
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[0.82rem] font-bold tracking-wide text-[#5B5778]">
                        기억하기
                      </span>
                      <p className="font-bold text-[var(--text-primary)]">
                        {section.remember}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </GlassPanel>
          ))}

          {/* 페이지 맨 아래 CTA */}
          <div className="flex justify-center pt-2 pb-4">
            <GlassButton href={ctaHref} variant="primary" size="lg">
              {ctaLabel}
            </GlassButton>
          </div>
        </div>
      </div>
    </main>
  );
}

