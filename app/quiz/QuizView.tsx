"use client";

import { useRef, useState } from "react";
import { Badge } from "@/components/Badge";
import { CodePanel } from "@/components/CodePanel";
import { GlassButton } from "@/components/GlassButton";
import { GlassPanel } from "@/components/GlassPanel";
import { GradientTitle } from "@/components/GradientTitle";
import { ProgressBar } from "@/components/ProgressBar";
import { Tag } from "@/components/Tag";
import {
  CIRCLED_NUMBERS,
  QUIZ_QUESTIONS,
  type ChoiceNumber,
} from "@/data/quiz";
import { submitQuizResult } from "@/lib/sheet";

type QuizScreen = "start" | "question" | "comment" | "result";
type SaveStatus = "idle" | "saving" | "saved" | "error";

const MAX_COMMENT_LENGTH = 300;

function getNameError(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return "이름을 입력해 주세요.";
  }
  if (trimmed.length > 20) {
    return "이름은 20자 이내로 입력해 주세요.";
  }
  return null;
}

function getStudentIdError(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return "학번을 입력해 주세요.";
  }
  if (!/^\d+$/.test(trimmed)) {
    return "학번은 숫자만 입력해 주세요.";
  }
  if (trimmed.length < 6 || trimmed.length > 12) {
    return "학번은 6~12자리 숫자로 입력해 주세요.";
  }
  return null;
}

export function QuizView() {
  const [screen, setScreen] = useState<QuizScreen>("start");
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [touchedName, setTouchedName] = useState(false);
  const [touchedStudentId, setTouchedStudentId] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, ChoiceNumber>>({});
  const [comment, setComment] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const isSubmittingRef = useRef(false);

  const totalCount = QUIZ_QUESTIONS.length;
  const nameError = getNameError(name);
  const studentIdError = getStudentIdError(studentId);
  const showNameError = (touchedName || name.length > 0) && nameError !== null;
  const showStudentIdError =
    (touchedStudentId || studentId.length > 0) && studentIdError !== null;
  const canStart = nameError === null && studentIdError === null && agreed;

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedAnswer = answers[currentQuestion.number];
  const allAnswered = QUIZ_QUESTIONS.every(
    (q) => answers[q.number] !== undefined,
  );
  const isLastQuestion = currentIndex === totalCount - 1;

  const handleStart = () => {
    setTouchedName(true);
    setTouchedStudentId(true);
    if (!canStart) return;
    setCurrentIndex(0);
    setScreen("question");
  };

  const handleSelectChoice = (choiceNumber: ChoiceNumber) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.number]: choiceNumber,
    }));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      if (!allAnswered) return;
      setScreen("comment");
      return;
    }
    setCurrentIndex((prev) => Math.min(totalCount - 1, prev + 1));
  };

  const handleBackToLastQuestion = () => {
    setCurrentIndex(totalCount - 1);
    setScreen("question");
  };

  const sendToSheet = async (expectedCorrectCount: number) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setSaveStatus("saving");

    const choices = QUIZ_QUESTIONS.map((q) => answers[q.number]);

    try {
      const result = await submitQuizResult({
        name: name.trim(),
        studentId: studentId.trim(),
        choices,
        comment: comment.trim(),
      });

      if (!result.ok) {
        setSaveStatus("error");
        return;
      }

      if (result.correct !== expectedCorrectCount) {
        console.warn(
          `[quiz] 채점 결과 불일치: 화면=${expectedCorrectCount}, 서버=${result.correct}`,
        );
      }

      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleSubmit = () => {
    if (!allAnswered || saveStatus === "saving" || isSubmittingRef.current) {
      return;
    }
    const expectedCorrectCount = QUIZ_QUESTIONS.filter(
      (q) => answers[q.number] === q.answer,
    ).length;
    setScreen("result");
    void sendToSheet(expectedCorrectCount);
  };

  const handleRetrySubmit = () => {
    if (saveStatus === "saving" || isSubmittingRef.current) return;
    const expectedCorrectCount = QUIZ_QUESTIONS.filter(
      (q) => answers[q.number] === q.answer,
    ).length;
    void sendToSheet(expectedCorrectCount);
  };

  const handleReset = () => {
    setName("");
    setStudentId("");
    setTouchedName(false);
    setTouchedStudentId(false);
    setAgreed(false);
    setAnswers({});
    setComment("");
    setSaveStatus("idle");
    isSubmittingRef.current = false;
    setCurrentIndex(0);
    setScreen("start");
  };

  if (screen === "start") {
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <GlassPanel as="section" padding="lg" className="w-full">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <GradientTitle as="h1" size="lg">
                함수 퀴즈 · 5문제
              </GradientTitle>
              <p className="text-[var(--text-secondary)]">
                코드를 실행하지 않고 눈으로 풀 수 있어요. 제출하면 점수와 해설이
                나와요.
              </p>
            </div>

            <form
              className="flex flex-col gap-5"
              onSubmit={(e) => {
                e.preventDefault();
                handleStart();
              }}
              noValidate
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="quiz-student-name"
                  className="text-[0.94rem] font-bold text-[var(--text-primary)]"
                >
                  이름
                </label>
                <input
                  id="quiz-student-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouchedName(true)}
                  placeholder="이름을 입력하세요 (1~20자)"
                  autoComplete="off"
                  aria-invalid={showNameError}
                  aria-describedby={showNameError ? "name-error" : undefined}
                  className="w-full rounded-2xl border border-white/85 bg-white/65 px-4 py-3 text-[1rem] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 shadow-[inset_0_2px_4px_rgba(108,92,180,0.08)] focus:border-[#3D8BFF] focus:outline-none focus:ring-2 focus:ring-[#3D8BFF]/25"
                />
                {showNameError && (
                  <p
                    id="name-error"
                    role="alert"
                    className="text-[0.88rem] font-medium text-red-600"
                  >
                    {nameError}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="quiz-student-id"
                  className="text-[0.94rem] font-bold text-[var(--text-primary)]"
                >
                  학번
                </label>
                <input
                  id="quiz-student-id"
                  type="text"
                  inputMode="numeric"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  onBlur={() => setTouchedStudentId(true)}
                  placeholder="학번을 입력하세요 (숫자 6~12자리)"
                  autoComplete="off"
                  aria-invalid={showStudentIdError}
                  aria-describedby={
                    showStudentIdError ? "student-id-error" : undefined
                  }
                  className="font-display w-full rounded-2xl border border-white/85 bg-white/65 px-4 py-3 text-[1rem] text-[var(--text-primary)] placeholder:font-sans placeholder:text-[var(--text-secondary)]/65 shadow-[inset_0_2px_4px_rgba(108,92,180,0.08)] focus:border-[#3D8BFF] focus:outline-none focus:ring-2 focus:ring-[#3D8BFF]/25"
                />
                {showStudentIdError && (
                  <p
                    id="student-id-error"
                    role="alert"
                    className="text-[0.88rem] font-medium text-red-600"
                  >
                    {studentIdError}
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-white/80 bg-white/45 p-4">
                <p className="text-[0.92rem] text-[var(--text-secondary)]">
                  이름과 학번은 성적 기록에만 쓰이며, 과제 제작자와 담당 교수만
                  볼 수 있는 구글 시트에 저장됩니다.
                </p>
                <label className="mt-3 flex cursor-pointer items-center gap-2.5 select-none">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="h-5 w-5 cursor-pointer rounded accent-[#3D8BFF]"
                  />
                  <span className="text-[0.95rem] font-bold text-[var(--text-primary)]">
                    안내를 확인했어요
                  </span>
                </label>
              </div>

              <div className="pt-1">
                <GlassButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={!canStart}
                >
                  시작하기
                </GlassButton>
              </div>
            </form>
          </div>
        </GlassPanel>
      </main>
    );
  }

  if (screen === "question") {
    return (
      <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-10">
        <GlassPanel as="section" padding="lg" className="w-full">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <Tag>
                  {currentIndex + 1} / {totalCount}
                </Tag>
              </div>
              <ProgressBar value={currentIndex + 1} max={totalCount} />
            </div>

            <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              {currentQuestion.question}
            </h2>

            {currentQuestion.code && (
              <CodePanel title="python">
                <pre className="whitespace-pre font-code text-[0.94rem] leading-[1.7] text-[#F4F3FA]">
                  {currentQuestion.code}
                </pre>
              </CodePanel>
            )}

            <div className="flex flex-col gap-3">
              {currentQuestion.choices.map((choiceText, index) => {
                const choiceNumber = (index + 1) as ChoiceNumber;
                const isSelected = selectedAnswer === choiceNumber;

                return (
                  <button
                    key={choiceNumber}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectChoice(choiceNumber)}
                    style={
                      isSelected
                        ? {
                          border: "2px solid transparent",
                          backgroundImage:
                            "linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), var(--pearl-gradient)",
                          backgroundOrigin: "border-box",
                          backgroundClip: "padding-box, border-box",
                        }
                        : undefined
                    }
                    className={`flex w-full cursor-pointer items-center gap-3.5 rounded-2xl px-5 py-4 text-left text-[1.02rem] font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D8BFF] ${isSelected
                      ? "font-bold text-[var(--text-primary)] shadow-[0_6px_22px_-4px_rgba(201,184,255,0.6),0_4px_14px_-2px_rgba(247,181,214,0.45)]"
                      : "border border-white/85 bg-white/55 text-[var(--text-primary)] shadow-[0_4px_14px_-4px_rgba(108,92,180,0.12)] hover:bg-white/75"
                      }`}
                  >
                    <span className="font-display shrink-0 text-lg font-bold text-[var(--text-primary)]">
                      {CIRCLED_NUMBERS[choiceNumber]}
                    </span>
                    <span className="font-code sm:font-sans">{choiceText}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <div className="flex items-center justify-between gap-3">
                <GlassButton
                  variant="secondary"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                >
                  이전
                </GlassButton>

                {isLastQuestion ? (
                  <GlassButton
                    variant="primary"
                    onClick={handleNext}
                    disabled={!allAnswered}
                  >
                    다음
                  </GlassButton>
                ) : (
                  <GlassButton variant="primary" onClick={handleNext}>
                    다음
                  </GlassButton>
                )}
              </div>

              {isLastQuestion && !allAnswered && (
                <p className="text-right text-[0.88rem] text-[var(--text-secondary)]">
                  다섯 문제를 모두 고르면 넘어갈 수 있어요.
                </p>
              )}
            </div>
          </div>
        </GlassPanel>
      </main>
    );
  }

  if (screen === "comment") {
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-10">
        <GlassPanel as="section" padding="lg" className="w-full">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <GradientTitle as="h1" size="lg">
                마지막으로 한마디
              </GradientTitle>
              <p className="text-[var(--text-secondary)]">
                함수 학습 페이지에 대한 의견을 자유롭게 남겨 주세요. (선택)
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <textarea
                id="quiz-comment"
                rows={5}
                maxLength={MAX_COMMENT_LENGTH}
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value.slice(0, MAX_COMMENT_LENGTH))
                }
                placeholder="좋았던 점, 어려웠던 점, 바라는 점 등을 적어 주세요."
                autoComplete="off"
                className="w-full resize-none rounded-2xl border border-white/85 bg-white/65 px-4 py-3 text-[1rem] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 shadow-[inset_0_2px_4px_rgba(108,92,180,0.08)] focus:border-[#3D8BFF] focus:outline-none focus:ring-2 focus:ring-[#3D8BFF]/25"
              />
              <p className="font-display text-right text-[0.88rem] font-medium text-[var(--text-secondary)]">
                {comment.length} / {MAX_COMMENT_LENGTH}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <GlassButton
                variant="secondary"
                onClick={handleBackToLastQuestion}
              >
                이전
              </GlassButton>
              <GlassButton
                variant="primary"
                onClick={handleSubmit}
                disabled={saveStatus === "saving"}
              >
                제출하기
              </GlassButton>
            </div>
          </div>
        </GlassPanel>
      </main>
    );
  }

  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => answers[q.number] === q.answer,
  ).length;
  const score = Math.round((correctCount / totalCount) * 100);
  const trimmedComment = comment.trim();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          {saveStatus === "saving" && <Badge color="blue">기록 중…</Badge>}
          {saveStatus === "saved" && <Badge color="green">기록 완료</Badge>}
          {saveStatus === "error" && (
            <>
              <Badge color="pink">기록 실패</Badge>
              <p className="text-[0.92rem] font-medium text-[var(--text-secondary)]">
                인터넷 연결을 확인하고 다시 시도해 주세요
              </p>
              <GlassButton
                variant="secondary"
                size="sm"
                onClick={handleRetrySubmit}
              >
                다시 보내기
              </GlassButton>
            </>
          )}
        </div>

        <GlassPanel as="section" padding="lg" className="text-center">
          <div className="flex flex-col items-center gap-3">
            <Tag>채점 결과</Tag>
            <p className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {totalCount}문제 중 {correctCount}개
            </p>
            <GradientTitle as="h1" size="xl" className="justify-center">
              {score}점
            </GradientTitle>
          </div>
        </GlassPanel>

        <div className="flex flex-col gap-4">
          {QUIZ_QUESTIONS.map((q) => {
            const userAnswer = answers[q.number];
            const isCorrect = userAnswer === q.answer;

            return (
              <GlassPanel key={q.number} as="article" padding="md">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <Tag>문제 {q.number}</Tag>
                    <Badge color={isCorrect ? "green" : "pink"}>
                      {isCorrect ? "O" : "X"}
                    </Badge>
                  </div>

                  <h2 className="text-lg font-bold text-[var(--text-primary)]">
                    {q.question}
                  </h2>

                  {q.code && (
                    <CodePanel>
                      <pre className="whitespace-pre font-code text-[0.9rem] leading-[1.65] text-[#F4F3FA]">
                        {q.code}
                      </pre>
                    </CodePanel>
                  )}

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-white/80 bg-white/55 px-4 py-3 text-[0.96rem] font-bold text-[var(--text-primary)]">
                    <span>
                      내 답 {userAnswer ? CIRCLED_NUMBERS[userAnswer] : "-"}
                      {userAnswer ? ` ${q.choices[userAnswer - 1]}` : ""}
                    </span>
                    <span className="text-[var(--text-secondary)]">·</span>
                    <span>
                      정답 {CIRCLED_NUMBERS[q.answer]} {q.choices[q.answer - 1]}
                    </span>
                  </div>

                  <p className="text-[0.96rem] leading-relaxed text-[var(--text-secondary)]">
                    {q.explanation}
                  </p>
                </div>
              </GlassPanel>
            );
          })}
        </div>

        <div className="flex justify-center pt-2">
          <GlassButton variant="primary" size="lg" onClick={handleReset}>
            처음부터 다시
          </GlassButton>
        </div>

        {trimmedComment.length > 0 && (
          <GlassPanel as="section" padding="sm">
            <div className="flex flex-col gap-2">
              <div>
                <Tag>내 코멘트</Tag>
              </div>
              <p className="whitespace-pre-wrap text-[0.92rem] leading-relaxed text-[var(--text-secondary)]">
                {trimmedComment}
              </p>
            </div>
          </GlassPanel>
        )}
      </div>
    </main>
  );
}
