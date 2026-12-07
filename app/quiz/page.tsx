import type { Metadata } from "next";
import { QuizView } from "./QuizView";

export const metadata: Metadata = {
  title: "함수 퀴즈 · 5문제 | 파이썬 함수 퀴즈",
  description:
    "코드를 실행하지 않고 눈으로 풀 수 있는 파이썬 함수 객관식 퀴즈 5문제입니다.",
};

export default function QuizPage() {
  return <QuizView />;
}
