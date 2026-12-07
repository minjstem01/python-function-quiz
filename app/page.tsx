import { GlassButton } from "@/components/GlassButton";
import { GlassPanel } from "@/components/GlassPanel";
import { GradientTitle } from "@/components/GradientTitle";

export default function Home() {
  return (
    <main className="relative flex w-full flex-1 items-center justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-14">
      <div className="relative flex w-full max-w-2xl items-center justify-center">
        {/* 유리 패널 뒤에서 빛나는 핑크·라벤더 진주빛 구슬 (CSS 전용) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
        >
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-[26rem] sm:w-[26rem]">
            {/* 천천히 떠오르는 구슬 + 빛나는 고리 */}
            <div className="pearl-orb-float relative flex items-center justify-center">
              <div className="pearl-orb h-44 w-44 rounded-full sm:h-72 sm:w-72" />
              <div
                className="pearl-ring pointer-events-none absolute h-56 w-56 rounded-full sm:h-[22rem] sm:w-[22rem]"
                style={{ transformStyle: "preserve-3d" }}
              />
            </div>

            {/* 구슬 주변의 작은 반짝임 점 */}
            <span className="pearl-sparkle absolute top-4 left-6 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.95)] sm:top-6 sm:left-10" />
            <span
              className="pearl-sparkle absolute top-10 right-5 h-2 w-2 rounded-full bg-[#A8E6FF] shadow-[0_0_10px_3px_rgba(168,230,255,0.95)] sm:top-14 sm:right-8"
              style={{ animationDelay: "0.9s" }}
            />
            <span
              className="pearl-sparkle absolute bottom-14 left-3 h-2 w-2 rounded-full bg-[#F7B5D6] shadow-[0_0_10px_3px_rgba(247,181,214,0.95)] sm:bottom-20 sm:left-4"
              style={{ animationDelay: "1.6s" }}
            />
            <span
              className="pearl-sparkle absolute right-6 bottom-12 h-3 w-3 rounded-full bg-white shadow-[0_0_14px_4px_rgba(201,184,255,0.95)] sm:right-10 sm:bottom-16"
              style={{ animationDelay: "2.2s" }}
            />
            <span
              className="pearl-sparkle absolute top-1/2 -left-2 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.9)] sm:-left-4"
              style={{ animationDelay: "1.2s" }}
            />

            {/* 아래쪽 빛이 번지는 유리 받침대 */}
            <div className="pearl-pedestal absolute -bottom-2 h-9 w-48 rounded-full blur-[1px] sm:-bottom-3 sm:h-12 sm:w-80" />
          </div>
        </div>

        {/* 화면 가운데 반투명 유리 패널 */}
        <GlassPanel
          as="section"
          padding="lg"
          className="z-10 w-full text-center"
        >
          <div className="mx-auto flex max-w-xl flex-col items-center gap-4 sm:gap-5">
            <GradientTitle
              as="h1"
              size="xl"
              className="justify-center text-5xl sm:text-6xl"
            >
              Python
            </GradientTitle>

            <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              초보자를 위한 파이썬 코딩 학습 · 함수
            </h2>

            <p className="text-[var(--text-secondary)]">
              def부터 return, SWAP, 디폴트 매개변수까지 눈으로 보며 배우는
              파이썬 함수
            </p>

            <div className="mt-2 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <GlassButton
                href="/learn"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                함수 배우기
              </GlassButton>
              <GlassButton
                href="/quiz"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                퀴즈 풀기
              </GlassButton>
            </div>
          </div>
        </GlassPanel>
      </div>
    </main>
  );
}
