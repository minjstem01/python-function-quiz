"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CodePanel } from "@/components/CodePanel";
import { GlassButton } from "@/components/GlassButton";
import { Tag } from "@/components/Tag";
import type { AnimationScene, OrbMood } from "@/data/scenes";

interface AnimationStageProps {
  scene: AnimationScene;
}

interface Point {
  x: number;
  y: number;
}

interface ArrowLine {
  key: string;
  from: Point;
  to: Point;
  isGlobal: boolean;
  isHighlighted: boolean;
}

interface NoteCoords {
  id: string;
  label: string;
  from: Point;
  to: Point;
  delayMs: number;
}

const MOOD_FACE: Record<OrbMood, string> = {
  normal: "·‿·",
  happy: "^‿^",
  surprised: "°o°",
  sad: "·︵·",
};

const FLIGHT_DURATION_MS = 560;

export function AnimationStage({ scene }: AnimationStageProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [arrivedNoteKeys, setArrivedNoteKeys] = useState<string[]>([]);
  const [rewoundStepIndex, setRewoundStepIndex] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const varRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const orbRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [arrows, setArrows] = useState<ArrowLine[]>([]);
  const [noteCoords, setNoteCoords] = useState<NoteCoords[]>([]);

  const totalSteps = scene.steps.length;
  const currentStep = scene.steps[stepIndex] ?? scene.steps[0];
  const stepDurationMs = scene.stepDurationMs ?? 1800;

  const isRewound =
    currentStep.rewindTo !== undefined &&
    !prefersReducedMotion &&
    rewoundStepIndex === stepIndex;

  const activeOrbs = isRewound ? currentStep.rewindTo!.orbs : currentStep.orbs;
  const activeNamespaces = isRewound
    ? currentStep.rewindTo!.namespaces
    : currentStep.namespaces;
  const activeSpeechBubble = isRewound
    ? currentStep.rewindTo!.speechBubble
    : currentStep.speechBubble;

  const displayCodeLines = useMemo(() => {
    const baseLines = scene.code.split("\n");
    const patch = currentStep.codePatch;
    const result: {
      key: string;
      lineNumber: number;
      label: string;
      text: string;
      isPatched: boolean;
    }[] = [];

    let visibleLineNum = 0;
    baseLines.forEach((line, idx) => {
      const lineNum = idx + 1;
      if (patch?.removeLines?.includes(lineNum)) {
        return;
      }
      visibleLineNum += 1;
      const replaced = patch?.replaceLines?.[lineNum];
      result.push({
        key: `line-${lineNum}`,
        lineNumber: lineNum,
        label: String(visibleLineNum),
        text: replaced !== undefined ? replaced : line,
        isPatched: replaced !== undefined,
      });

      if (patch?.insertAfterLine?.line === lineNum) {
        result.push({
          key: `insert-after-${lineNum}`,
          lineNumber: -1,
          label: "+",
          text: patch.insertAfterLine.text,
          isPatched: true,
        });
      }
    });

    return result;
  }, [scene.code, currentStep.codePatch]);

  // 기기의 '동작 줄이기' 설정 감지
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // 자동 재생 타이머 (1.8초 간격, 마지막 단계에서 멈춤)
  useEffect(() => {
    if (!isPlaying || stepIndex >= totalSteps - 1) return;

    const timer = window.setTimeout(() => {
      setArrivedNoteKeys([]);
      setRewoundStepIndex(null);
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next >= totalSteps - 1) {
          setIsPlaying(false);
        }
        return Math.min(next, totalSteps - 1);
      });
    }, stepDurationMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, totalSteps, stepDurationMs]);

  // 되감기(미리보기 후 원래 상태로 복원) 타이머
  useEffect(() => {
    const rewind = currentStep.rewindTo;
    if (!rewind || prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setRewoundStepIndex(stepIndex);
    }, rewind.delayMs);

    return () => window.clearTimeout(timer);
  }, [stepIndex, currentStep.rewindTo, prefersReducedMotion]);

  // 주소 쪽지가 날아가 도착하면 화살표가 나타나도록 타이머 관리
  useEffect(() => {
    const notes = currentStep.flyingNotes ?? [];
    if (notes.length === 0 || prefersReducedMotion) return;

    const timers = notes.map((note) => {
      const arriveAt = (note.delayMs ?? 0) + FLIGHT_DURATION_MS;
      const noteKey = `${stepIndex}:${note.id}`;
      return window.setTimeout(() => {
        setArrivedNoteKeys((prev) =>
          prev.includes(noteKey) ? prev : [...prev, noteKey]
        );
      }, arriveAt);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [stepIndex, currentStep, prefersReducedMotion]);

  // 아직 날아가는 중인 쪽지의 도착 변수 목록
  const pendingTargets = useMemo(() => {
    const notes = currentStep.flyingNotes ?? [];
    if (prefersReducedMotion || notes.length === 0) return new Set<string>();
    const pending = new Set<string>();
    for (const note of notes) {
      const noteKey = `${stepIndex}:${note.id}`;
      if (!arrivedNoteKeys.includes(noteKey)) {
        pending.add(note.to);
      }
    }
    return pending;
  }, [currentStep.flyingNotes, stepIndex, arrivedNoteKeys, prefersReducedMotion]);

  // 변수 상자 → 값 구슬 화살표 & 날아가는 쪽지 좌표 계산
  const measureStage = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const nextArrows: ArrowLine[] = [];

    for (const ns of activeNamespaces) {
      if (ns.state === "exiting") continue;
      for (const variable of ns.variables) {
        const varKey = `${ns.id}:${variable.name}`;
        if (!variable.targetAddress || pendingTargets.has(varKey)) continue;

        const varEl = varRefs.current[varKey];
        const orbEl = orbRefs.current[variable.targetAddress];
        if (!varEl || !orbEl) continue;

        const vRect = varEl.getBoundingClientRect();
        const oRect = orbEl.getBoundingClientRect();

        nextArrows.push({
          key: `${varKey}->${variable.targetAddress}`,
          from: {
            x: vRect.left - stageRect.left + vRect.width / 2,
            y: vRect.bottom - stageRect.top - 2,
          },
          to: {
            x: oRect.left - stageRect.left + oRect.width / 2,
            y: oRect.top - stageRect.top + 2,
          },
          isGlobal: ns.id === "global",
          isHighlighted: Boolean(variable.highlight),
        });
      }
    }

    const nextNotes: NoteCoords[] = [];
    if (!prefersReducedMotion && currentStep.flyingNotes) {
      for (const note of currentStep.flyingNotes) {
        const toEl = varRefs.current[note.to];
        if (!toEl) continue;

        let fromPoint: Point | null = null;
        if (note.from === "stage:topRight") {
          fromPoint = {
            x: stageRect.width * 0.76,
            y: 36,
          };
        } else {
          const fromEl = varRefs.current[note.from];
          if (fromEl) {
            const fRect = fromEl.getBoundingClientRect();
            fromPoint = {
              x: fRect.left - stageRect.left + fRect.width / 2,
              y: fRect.top - stageRect.top + fRect.height / 2,
            };
          }
        }

        if (!fromPoint) continue;
        const tRect = toEl.getBoundingClientRect();

        nextNotes.push({
          id: note.id,
          label: note.label,
          from: fromPoint,
          to: {
            x: tRect.left - stageRect.left + tRect.width / 2,
            y: tRect.top - stageRect.top + tRect.height / 2,
          },
          delayMs: note.delayMs ?? 0,
        });
      }
    }

    setArrows(nextArrows);
    setNoteCoords(nextNotes);
  }, [activeNamespaces, currentStep.flyingNotes, pendingTargets, prefersReducedMotion]);

  useLayoutEffect(() => {
    measureStage();
    const rafId = window.requestAnimationFrame(measureStage);
    return () => window.cancelAnimationFrame(rafId);
  }, [measureStage]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measureStage());
    observer.observe(stageEl);
    return () => observer.disconnect();
  }, [measureStage]);

  const handlePlay = () => {
    if (stepIndex >= totalSteps - 1) {
      setArrivedNoteKeys([]);
      setRewoundStepIndex(null);
      setStepIndex(0);
    }
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setArrivedNoteKeys([]);
    setRewoundStepIndex(null);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setArrivedNoteKeys([]);
    setRewoundStepIndex(null);
    setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setArrivedNoteKeys([]);
    setRewoundStepIndex(null);
    setStepIndex(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const targetTag = (e.target as HTMLElement)?.tagName;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "Home") {
      e.preventDefault();
      handleReset();
    } else if (e.key === " " && targetTag !== "BUTTON") {
      e.preventDefault();
      if (isPlaying) {
        handlePause();
      } else {
        handlePlay();
      }
    }
  };

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={`${scene.title} 애니메이션 무대`}
      onKeyDown={handleKeyDown}
      className="rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-[#38E1FF]"
    >
      <CodePanel
        title={scene.title}
        headerRight={
          <Tag className="border-[#38E1FF]/45 bg-white/90 text-[#1E1B3A]">
            {scene.tag}
          </Tag>
        }
      >
        <div className="flex flex-col gap-5">
          {/* 왼쪽 코드 · 오른쪽 무대 (모바일은 위 코드 · 아래 무대) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.45fr)] md:items-stretch">
            {/* 코드 영역 */}
            <div className="rounded-[18px] border border-white/10 bg-black/25 p-3 sm:p-4">
              <div className="min-w-max">
                {displayCodeLines.map((item) => {
                  const isActive =
                    item.lineNumber > 0 &&
                    currentStep.activeLines.includes(item.lineNumber);
                  const isDiagonal =
                    currentStep.codeDiagonalLines !== undefined &&
                    item.lineNumber >= currentStep.codeDiagonalLines[0] &&
                    item.lineNumber <= currentStep.codeDiagonalLines[1];

                  return (
                    <div
                      key={item.key}
                      className={`flex items-center justify-between gap-3 rounded-r-lg border-l-2 px-2 py-0.5 transition-colors duration-200 ${
                        item.isPatched
                          ? "border-[#34D46A] bg-[#34D46A]/18 text-[#F4F3FA] shadow-[inset_0_0_16px_rgba(52,212,106,0.18)]"
                          : isActive
                            ? "border-[#38E1FF] bg-[#38E1FF]/18 text-white shadow-[inset_0_0_16px_rgba(56,225,255,0.2)]"
                            : "border-transparent text-[#F4F3FA]/80"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className={`w-5 shrink-0 select-none text-right text-[0.8rem] ${
                            item.isPatched
                              ? "font-bold text-[#34D46A]"
                              : isActive
                                ? "font-bold text-[#38E1FF]"
                                : "text-[#A6A3B8]/50"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="whitespace-pre text-[0.9rem] leading-[1.65]">
                          {item.text.length > 0 ? item.text : " "}
                        </span>
                      </div>

                      {isDiagonal && (
                        <span
                          aria-hidden="true"
                          className="stage-diagonal-glow font-code shrink-0 text-[0.92rem] font-bold text-[#38E1FF] drop-shadow-[0_0_8px_rgba(56,225,255,0.85)]"
                        >
                          ↘
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 무대 영역 */}
            <div
              ref={stageRef}
              className="relative flex min-h-[290px] flex-col justify-between gap-6 overflow-hidden rounded-[18px] border border-white/12 bg-white/[0.03] p-3.5 sm:p-4"
            >
              {/* SVG 화살표 오버레이 */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              >
                <defs>
                  <marker
                    id={`arrow-sky-${scene.id}`}
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#38E1FF" />
                  </marker>
                  <marker
                    id={`arrow-lavender-${scene.id}`}
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#C9B8FF" />
                  </marker>
                  <filter
                    id={`arrow-glow-${scene.id}`}
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feGaussianBlur stdDeviation="2.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {arrows.map((arrow) => {
                  const midY = (arrow.from.y + arrow.to.y) / 2;
                  const d = `M ${arrow.from.x} ${arrow.from.y} C ${arrow.from.x} ${midY}, ${arrow.to.x} ${midY}, ${arrow.to.x} ${arrow.to.y}`;
                  const strokeColor = arrow.isGlobal ? "#38E1FF" : "#C9B8FF";
                  const markerId = arrow.isGlobal
                    ? `url(#arrow-sky-${scene.id})`
                    : `url(#arrow-lavender-${scene.id})`;

                  return (
                    <path
                      key={arrow.key}
                      d={d}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={arrow.isHighlighted ? 2.6 : 2}
                      strokeOpacity={arrow.isHighlighted ? 0.95 : 0.72}
                      markerEnd={markerId}
                      filter={`url(#arrow-glow-${scene.id})`}
                      className="transition-opacity duration-200"
                    />
                  );
                })}
              </svg>

              {/* 날아가는 주소 쪽지 (알약) */}
              {noteCoords.map((note) => (
                <div
                  key={`${stepIndex}-${note.id}`}
                  aria-hidden="true"
                  style={
                    {
                      "--from-x": `${note.from.x}px`,
                      "--from-y": `${note.from.y}px`,
                      "--to-x": `${note.to.x}px`,
                      "--to-y": `${note.to.y}px`,
                      "--fly-delay": `${note.delayMs}ms`,
                    } as React.CSSProperties
                  }
                  className="stage-flying-note font-code pointer-events-none absolute top-0 left-0 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#38E1FF]/80 bg-[#14172E]/95 px-2.5 py-0.5 text-[0.74rem] font-bold text-[#A8E6FF] shadow-[0_0_16px_rgba(56,225,255,0.55)]"
                >
                  {note.label}
                </div>
              ))}

              {/* 말풍선 (미리보기 / 되감기 안내) */}
              {activeSpeechBubble && (
                <div className="relative z-20 flex justify-center">
                  <div className="rounded-full border border-[#EEF25C]/65 bg-[#14172E]/95 px-3.5 py-1 text-[0.82rem] font-bold text-[#EEF25C] shadow-[0_0_18px_rgba(238,242,92,0.28)]">
                    💬 {activeSpeechBubble}
                  </div>
                </div>
              )}

              {/* 전역 함수 이름표 */}
              {currentStep.globalBadges && currentStep.globalBadges.length > 0 && (
                <div className="relative z-10 flex flex-wrap items-center gap-2">
                  <span className="font-code text-[0.72rem] font-bold text-[#A8E6FF]/75">
                    전역 함수
                  </span>
                  {currentStep.globalBadges.map((badge) => (
                    <span
                      key={badge.name}
                      className={`font-code rounded-full border px-2.5 py-0.5 text-[0.76rem] font-bold transition-all duration-200 ${
                        badge.highlight
                          ? "border-[#38E1FF]/80 bg-[#38E1FF]/20 text-white shadow-[0_0_14px_rgba(56,225,255,0.45)]"
                          : "border-white/20 bg-white/[0.06] text-[#F4F3FA]/80"
                      }`}
                    >
                      {badge.name}()
                    </span>
                  ))}
                </div>
              )}

              {/* 위쪽: 이름공간 상자들 + 기본값 대기석 */}
              {(activeNamespaces.length > 0 || currentStep.defaultBench) && (
                <div className="relative z-10 flex flex-wrap items-start justify-center gap-3 sm:gap-4">
                  {activeNamespaces.map((ns) => {
                    const isGlobal = ns.id === "global";
                    const stateClass =
                      !prefersReducedMotion && ns.state === "entering"
                        ? "stage-namespace-enter"
                        : !prefersReducedMotion && ns.state === "exiting"
                          ? "stage-namespace-exit pointer-events-none"
                          : ns.state === "exiting"
                            ? "opacity-25 pointer-events-none"
                            : "";

                    return (
                      <div
                        key={ns.id}
                        className={`flex min-w-[140px] flex-1 flex-col gap-2.5 rounded-2xl border border-dashed p-3 backdrop-blur-sm transition-all duration-300 ${
                          isGlobal
                            ? "border-[#A8E6FF]/50 bg-[#A8E6FF]/[0.06]"
                            : "border-[#C9B8FF]/60 bg-[#C9B8FF]/[0.09]"
                        } ${stateClass}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-code text-[0.76rem] font-bold ${
                              isGlobal ? "text-[#A8E6FF]" : "text-[#C9B8FF]"
                            }`}
                          >
                            {ns.label}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-2.5">
                          {ns.variables.map((variable) => {
                            const varKey = `${ns.id}:${variable.name}`;
                            const hasPointer =
                              Boolean(variable.targetAddress) &&
                              ns.state !== "exiting" &&
                              !pendingTargets.has(varKey);

                            return (
                              <div
                                key={varKey}
                                ref={(el) => {
                                  varRefs.current[varKey] = el;
                                }}
                                className={`relative flex min-w-[54px] flex-col items-center rounded-xl border px-2.5 py-1.5 backdrop-blur-md transition-all duration-200 ${
                                  variable.errorShake
                                    ? `border-[#F06EB6] bg-[#F06EB6]/20 shadow-[0_0_16px_rgba(240,110,182,0.45)] ${
                                        !prefersReducedMotion
                                          ? "stage-error-shake"
                                          : ""
                                      }`
                                    : variable.highlight && hasPointer
                                      ? "border-[#38E1FF]/80 bg-white/15 shadow-[0_0_16px_rgba(56,225,255,0.3)]"
                                      : "border-white/25 bg-white/[0.07]"
                                }`}
                              >
                                <span className="font-code text-[0.84rem] font-bold text-[#F4F3FA]">
                                  {variable.name}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={`mt-1 h-2 w-2 rounded-full transition-colors duration-200 ${
                                    hasPointer
                                      ? isGlobal
                                        ? "bg-[#38E1FF] shadow-[0_0_8px_#38E1FF]"
                                        : "bg-[#C9B8FF] shadow-[0_0_8px_#C9B8FF]"
                                      : variable.errorShake
                                        ? "border border-[#F06EB6] bg-[#F06EB6]/40"
                                        : "border border-white/35 bg-transparent"
                                  }`}
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  {/* 기본값 대기석 */}
                  {currentStep.defaultBench && (
                    <div className="flex flex-col gap-2 rounded-2xl border border-[#EEF25C]/40 bg-[#EEF25C]/[0.06] p-3 backdrop-blur-sm">
                      <span className="font-code text-[0.74rem] font-bold text-[#EEF25C]">
                        {currentStep.defaultBench.label ?? "기본값 대기석"}
                      </span>
                      <div className="flex items-center justify-center gap-3">
                        {currentStep.defaultBench.orbs.map((orb) => {
                          const mood = orb.mood ?? "normal";
                          return (
                            <div
                              key={orb.address}
                              className="flex flex-col items-center gap-1"
                            >
                              <div
                                ref={(el) => {
                                  orbRefs.current[orb.address] = el;
                                }}
                                className={`stage-orb-pearl flex h-12 w-12 flex-col items-center justify-center rounded-full text-[#1E1B3A] transition-all duration-200 ${
                                  orb.highlight
                                    ? "ring-2 ring-[#38E1FF] ring-offset-2 ring-offset-[#0F1324]"
                                    : ""
                                } ${
                                  !prefersReducedMotion &&
                                  currentStep.defaultBench?.jumping
                                    ? "stage-orb-jump"
                                    : ""
                                }`}
                              >
                                <span className="font-code text-[0.9rem] font-bold leading-none">
                                  {orb.value}
                                </span>
                                <span
                                  aria-label={`표정 ${mood}`}
                                  className="font-code mt-0.5 text-[0.62rem] font-bold leading-none text-[#1E1B3A]/80"
                                >
                                  {MOOD_FACE[mood]}
                                </span>
                              </div>
                              <span className="font-code text-[0.68rem] text-[#A8E6FF]/75">
                                {orb.address}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 호출 탑 (장면 4 등) */}
              {currentStep.callStack !== undefined && (
                <div className="relative z-10 flex flex-col items-center justify-end gap-2 py-1">
                  <div className="flex w-full max-w-[300px] flex-col-reverse gap-2 rounded-2xl border border-white/12 bg-black/20 p-3 min-h-[144px]">
                    {currentStep.callStack.length === 0 && (
                      <div className="my-auto text-center text-[0.8rem] text-[#A6A3B8]/70">
                        호출 탑이 비어 있어요
                      </div>
                    )}
                    {currentStep.callStack.map((frame) => {
                      const stateAnim =
                        !prefersReducedMotion && frame.state === "entering"
                          ? "stage-stack-enter"
                          : !prefersReducedMotion && frame.state === "exiting"
                            ? "stage-stack-exit"
                            : frame.state === "exiting"
                              ? "opacity-30"
                              : "";
                      const isWaiting = frame.state === "waiting";

                      return (
                        <div
                          key={frame.id}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 backdrop-blur-md transition-all duration-200 ${
                            isWaiting
                              ? "border-white/15 bg-white/[0.04] opacity-55"
                              : "border-[#38E1FF]/70 bg-[#38E1FF]/16 shadow-[0_0_16px_rgba(56,225,255,0.28)]"
                          } ${stateAnim}`}
                        >
                          <span className="font-code text-[0.86rem] font-bold text-[#F4F3FA]">
                            {frame.label}()
                          </span>
                          {frame.bookmark && (
                            <span className="font-code rounded-r-full rounded-l-sm border border-[#EEF25C]/65 bg-[#EEF25C]/15 px-2 py-0.5 text-[0.72rem] font-bold text-[#EEF25C]">
                              🔖 {frame.bookmark}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {currentStep.stackCompleteBanner && (
                    <div className="rounded-full border border-[#38E1FF]/60 bg-[#38E1FF]/15 px-3.5 py-1 text-[0.8rem] font-bold text-[#A8E6FF] shadow-[0_0_16px_rgba(56,225,255,0.3)]">
                      ✦ {currentStep.stackCompleteBanner}
                    </div>
                  )}
                </div>
              )}

              {/* 아래쪽: 메모리 줄 + 출력 칸 + 예시 주소 안내 */}
              {(activeOrbs.length > 0 ||
                currentStep.output !== undefined ||
                scene.addressNote) && (
                <div className="relative z-10 flex flex-col gap-2.5">
                  {(activeOrbs.length > 0 ||
                    currentStep.output !== undefined) && (
                    <div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-white/10 bg-black/25 px-3.5 py-3">
                      {/* 메모리 값 구슬 줄 */}
                      {activeOrbs.length > 0 && (
                        <div className="flex flex-col gap-2">
                          <span className="font-code text-[0.74rem] font-bold tracking-wide text-[#A6A3B8]">
                            메모리
                          </span>
                          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                            {activeOrbs.map((orb, orbIdx) => {
                              const mood = orb.mood ?? "normal";
                              const showHighFiveSparkle =
                                orb.highFive &&
                                orbIdx < activeOrbs.length - 1 &&
                                activeOrbs[orbIdx + 1]?.highFive;

                              return (
                                <div
                                  key={orb.address}
                                  className="relative flex items-center gap-2"
                                >
                                  <div
                                    className={`flex flex-col items-center gap-1 transition-opacity duration-300 ${
                                      orb.faded
                                        ? "opacity-40 grayscale-[35%]"
                                        : ""
                                    }`}
                                  >
                                    <div className="relative flex items-center">
                                      {orb.shrug && (
                                        <span
                                          aria-hidden="true"
                                          className="font-code -mr-1 text-[0.8rem] font-bold text-[#C9B8FF]"
                                        >
                                          ¯\_
                                        </span>
                                      )}
                                      <div
                                        ref={(el) => {
                                          orbRefs.current[orb.address] = el;
                                        }}
                                        className={`stage-orb-pearl flex h-13 w-13 flex-col items-center justify-center rounded-full text-[#1E1B3A] transition-all duration-200 sm:h-14 sm:w-14 ${
                                          orb.highlight
                                            ? "ring-2 ring-[#38E1FF] ring-offset-2 ring-offset-[#0F1324]"
                                            : ""
                                        } ${
                                          !prefersReducedMotion && orb.highFive
                                            ? "stage-orb-highfive"
                                            : ""
                                        } ${
                                          !prefersReducedMotion && orb.shrug
                                            ? "stage-orb-shrug"
                                            : ""
                                        }`}
                                      >
                                        <span className="font-code text-[0.95rem] font-bold leading-none">
                                          {orb.value}
                                        </span>
                                        <span
                                          aria-label={`표정 ${mood}`}
                                          className="font-code mt-0.5 text-[0.66rem] font-bold leading-none text-[#1E1B3A]/80"
                                        >
                                          {MOOD_FACE[mood]}
                                        </span>
                                      </div>
                                      {orb.shrug && (
                                        <span
                                          aria-hidden="true"
                                          className="font-code -ml-1 text-[0.8rem] font-bold text-[#C9B8FF]"
                                        >
                                          _/¯
                                        </span>
                                      )}
                                    </div>
                                    <span className="font-code text-[0.72rem] text-[#A8E6FF]/85">
                                      {orb.address}
                                    </span>
                                  </div>

                                  {showHighFiveSparkle && (
                                    <span
                                      aria-hidden="true"
                                      className="font-code -mt-4 text-[0.95rem] text-[#EEF25C]"
                                    >
                                      ✦
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 출력 칸 */}
                      {currentStep.output !== undefined && (
                        <div className="flex flex-1 flex-col items-end gap-1">
                          <span
                            className={`font-code text-[0.72rem] font-bold ${
                              currentStep.isError
                                ? "text-[#F06EB6]"
                                : "text-[#34D46A]"
                            }`}
                          >
                            출력
                          </span>
                          <pre
                            className={`font-code max-w-full overflow-x-auto whitespace-pre-wrap rounded-xl border px-3.5 py-1.5 text-[0.9rem] font-bold ${
                              currentStep.isError
                                ? "border-[#F06EB6]/70 bg-[#F06EB6]/15 text-[#F06EB6] shadow-[0_0_16px_rgba(240,110,182,0.3)]"
                                : "border-[#34D46A]/60 bg-[#34D46A]/15 text-[#F4F3FA] shadow-[0_0_16px_rgba(52,212,106,0.28)]"
                            }`}
                          >
                            {currentStep.output}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}

                  {scene.addressNote && (
                    <p className="text-right text-[0.7rem] text-[#A6A3B8]/75">
                      {scene.addressNote}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 무대 아래: 자막 한 줄 + 단계 점 + 조작 버튼 */}
          <div className="flex flex-col gap-3.5 border-t border-white/10 pt-4">
            <div className="flex flex-col items-center justify-between gap-2.5 sm:flex-row">
              <p
                aria-live="polite"
                className="font-sans text-center text-[0.98rem] font-bold text-[#F4F3FA] sm:text-left"
              >
                {currentStep.caption}
              </p>

              {/* 단계 점 (●○○○) */}
              <div
                role="tablist"
                aria-label="애니메이션 단계"
                className="flex shrink-0 items-center gap-1.5"
              >
                {scene.steps.map((_, idx) => {
                  const isCurrent = idx === stepIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`${idx + 1}단계`}
                      onClick={() => {
                        setIsPlaying(false);
                        setArrivedNoteKeys([]);
                        setRewoundStepIndex(null);
                        setStepIndex(idx);
                      }}
                      className={`h-2.5 cursor-pointer rounded-full transition-all duration-200 ${
                        isCurrent
                          ? "w-6 bg-[#38E1FF] shadow-[0_0_10px_rgba(56,225,255,0.75)]"
                          : "w-2.5 bg-white/30 hover:bg-white/55"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* 제어 버튼 */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <GlassButton
                size="sm"
                variant="primary"
                onClick={handlePlay}
                disabled={isPlaying}
                aria-label="재생"
              >
                ▶ 재생
              </GlassButton>
              <GlassButton
                size="sm"
                variant="primary"
                onClick={handlePause}
                disabled={!isPlaying}
                aria-label="멈춤"
              >
                ❚❚ 멈춤
              </GlassButton>
              <GlassButton
                size="sm"
                variant="primary"
                onClick={handlePrev}
                disabled={stepIndex === 0}
                aria-label="이전 단계"
              >
                ◀ 이전
              </GlassButton>
              <GlassButton
                size="sm"
                variant="primary"
                onClick={handleNext}
                disabled={stepIndex === totalSteps - 1}
                aria-label="다음 단계"
              >
                다음 ▶
              </GlassButton>
              <GlassButton
                size="sm"
                variant="primary"
                onClick={handleReset}
                aria-label="다시 보기"
              >
                ↺ 다시 보기
              </GlassButton>
            </div>
          </div>
        </div>
      </CodePanel>
    </div>
  );
}
