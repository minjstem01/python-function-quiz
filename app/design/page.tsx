import { Badge } from "@/components/Badge";
import { CodePanel } from "@/components/CodePanel";
import { GlassButton } from "@/components/GlassButton";
import { GlassPanel } from "@/components/GlassPanel";
import { GradientTitle } from "@/components/GradientTitle";
import { ProgressBar } from "@/components/ProgressBar";
import { Tag } from "@/components/Tag";

const colorTokens = [
  { name: "--bg-top", hex: "#F4F3FA", label: "배경 상단" },
  { name: "--bg-bottom", hex: "#E6E2F3", label: "배경 하단" },
  { name: "--orb-lavender", hex: "#C9B8FF", label: "라벤더 빛" },
  { name: "--orb-pink", hex: "#F7B5D6", label: "핑크 빛" },
  { name: "--orb-sky", hex: "#A8E6FF", label: "하늘 빛" },
  { name: "--text-primary", hex: "#1E1B3A", label: "기본 글씨", dark: true },
  { name: "--text-secondary", hex: "#5B5778", label: "보조 글씨", dark: true },
  { name: "--status-green", hex: "#34D46A", label: "초록 (O)" },
  { name: "--status-blue", hex: "#3D8BFF", label: "파랑" },
  { name: "--status-yellow", hex: "#EEF25C", label: "노랑" },
  { name: "--status-pink", hex: "#F06EB6", label: "핑크 (X)" },
  { name: "--status-gray", hex: "#A6A3B8", label: "회색" },
];

const samplePythonCode = `def greet_student(name, score=100):
    # 한글 주석과 영문 코드가 같은 폭으로 정렬됩니다.
    message = f"{name} 학생의 점수는 {score}점입니다!"
    return message

print(greet_student("지수", 95))`;

export default function DesignSystemPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-6 sm:gap-8">
        {/* 상단 헤더 */}
        <GlassPanel as="section" padding="lg">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Tag>UI KIT</Tag>
              <Tag>DESIGN SYSTEM v1.0</Tag>
              <Badge color="blue">Holographic Glass</Badge>
            </div>
            <GradientTitle as="h1" size="xl">
              Python Function Quiz
            </GradientTitle>
            <p className="max-w-2xl text-[var(--text-secondary)]">
              은빛 라벤더 배경 위에 반투명 홀로그램 유리가 떠 있는 공통 디자인
              시스템입니다. 모바일과 데스크톱 모두에서 4.5:1 이상의 명도 대비와
              부드러운 가독성을 유지합니다.
            </p>
          </div>
        </GlassPanel>

        {/* 1. 색상 토큰 */}
        <GlassPanel as="section">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">1. 색상 변수 (Colors)</h2>
            <Tag>globals.css</Tag>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {colorTokens.map((token) => (
              <div
                key={token.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/60 shadow-sm"
              >
                <div
                  className="h-14 w-full border-b border-white/60"
                  style={{ backgroundColor: token.hex }}
                />
                <div className="p-3">
                  <div className="text-[0.88rem] font-bold text-[var(--text-primary)]">
                    {token.label}
                  </div>
                  <div className="font-code text-[0.78rem] text-[var(--text-secondary)]">
                    {token.name}
                  </div>
                  <div className="font-display text-[0.8rem] font-semibold text-[var(--text-primary)]">
                    {token.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-white/80 bg-white/55 p-4">
            <div className="mb-2 text-[0.9rem] font-bold">
              진주빛 강조 그라데이션 (--pearl-gradient)
            </div>
            <div
              className="h-10 w-full rounded-full border border-white/90 shadow-inner"
              style={{ background: "var(--pearl-gradient)" }}
            />
          </div>
        </GlassPanel>

        {/* 2. 글꼴 */}
        <GlassPanel as="section">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">2. 글꼴 (Typography)</h2>
            <Tag>17px / 1.7</Tag>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/80 bg-white/55 p-4">
              <Tag className="mb-2">넥슨Lv1고딕</Tag>
              <h3 className="text-lg font-bold">제목은 Bold (700)</h3>
              <p className="mt-1 text-[var(--text-secondary)]">
                본문은 Regular (400)로 17px 이상, 줄 간격 1.7을 적용해 읽기
                편안합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/55 p-4">
              <Tag className="mb-2">Space Grotesk</Tag>
              <div className="font-display text-2xl font-bold tracking-tight">
                Q03 · 95 / 100
              </div>
              <p className="mt-1 text-[0.94rem] text-[var(--text-secondary)]">
                사이트 이름, 문제 번호, 점수 같은 영문·숫자 표시에 사용합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/55 p-4">
              <Tag className="mb-2">D2Coding</Tag>
              <pre className="font-code overflow-x-auto text-[0.88rem] leading-relaxed text-[var(--text-primary)]">
                {`def f(x): # 함수\n    return x * 2`}
              </pre>
              <p className="mt-1 text-[0.94rem] text-[var(--text-secondary)]">
                한글과 영문이 섞여도 줄이 맞는 고정폭 글꼴입니다.
              </p>
            </div>
          </div>
        </GlassPanel>

        {/* 3. GradientTitle */}
        <GlassPanel as="section">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">3. GradientTitle</h2>
            <Tag>components/GradientTitle.tsx</Tag>
          </div>
          <div className="flex flex-col gap-4">
            <GradientTitle as="h2" size="xl">
              PYTHON QUIZ
            </GradientTitle>
            <GradientTitle as="h3" size="lg">
              함수의 반환값 이해하기
            </GradientTitle>
            <GradientTitle as="h3" size="md" sparkle={false}>
              장식 없는 중간 제목 (sparkle=false)
            </GradientTitle>
          </div>
        </GlassPanel>

        {/* 4. GlassButton */}
        <GlassPanel as="section">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">4. GlassButton</h2>
            <Tag>components/GlassButton.tsx</Tag>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <GlassButton variant="primary" size="sm">
                작은 Primary
              </GlassButton>
              <GlassButton variant="primary" size="md">
                기본 Primary
              </GlassButton>
              <GlassButton variant="primary" size="lg">
                큰 Primary
              </GlassButton>
              <GlassButton variant="primary" disabled>
                비활성 Primary
              </GlassButton>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <GlassButton variant="secondary" size="sm">
                작은 Secondary
              </GlassButton>
              <GlassButton variant="secondary" size="md">
                기본 Secondary
              </GlassButton>
              <GlassButton variant="secondary" size="lg">
                큰 Secondary
              </GlassButton>
              <GlassButton variant="secondary" disabled>
                비활성 Secondary
              </GlassButton>
            </div>

            <div className="max-w-sm">
              <GlassButton variant="primary" fullWidth>
                모바일 전체 너비 버튼 (Tab 포커스 지원)
              </GlassButton>
            </div>
          </div>
        </GlassPanel>

        {/* 5. Badge & Tag */}
        <GlassPanel as="section">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">5. Badge &amp; Tag</h2>
            <Tag>Badge.tsx / Tag.tsx</Tag>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-base font-bold text-[var(--text-secondary)]">
                Badge (상태색 단색 알약)
              </h3>
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge color="green">O 정답</Badge>
                <Badge color="pink">X 오답</Badge>
                <Badge color="blue">진행 중</Badge>
                <Badge color="yellow">힌트 보기</Badge>
                <Badge color="gray">미완료</Badge>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-base font-bold text-[var(--text-secondary)]">
                Tag (고정폭 외곽선 이름표)
              </h3>
              <div className="flex flex-wrap items-center gap-2.5">
                <Tag>1절. 함수의 정의</Tag>
                <Tag>2 / 5</Tag>
                <Tag>return</Tag>
                <Tag>매개변수</Tag>
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* 6. ProgressBar */}
        <GlassPanel as="section">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">6. ProgressBar</h2>
            <Tag>components/ProgressBar.tsx</Tag>
          </div>

          <div className="flex flex-col gap-5">
            <ProgressBar value={2} max={5} label="퀴즈 진행도" showValue />
            <ProgressBar value={85} max={100} label="달성 점수" showValue />
            <ProgressBar value={100} max={100} label="학습 완료" showValue />
            <ProgressBar value={0} max={5} label="시작 전" showValue />
          </div>
        </GlassPanel>

        {/* 7. CodePanel */}
        <GlassPanel as="section">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">7. CodePanel</h2>
            <Tag>components/CodePanel.tsx</Tag>
          </div>

          <CodePanel
            title="example_function.py"
            headerRight={<Tag className="border-white/25 bg-white/10 text-[#F4F3FA]">Python 3</Tag>}
          >
            <pre className="m-0 whitespace-pre">
              <code>{samplePythonCode}</code>
            </pre>
          </CodePanel>
        </GlassPanel>
      </div>
    </main>
  );
}
