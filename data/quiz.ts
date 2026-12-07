export type ChoiceNumber = 1 | 2 | 3 | 4;

export interface QuizQuestion {
  number: number;
  question: string;
  code?: string;
  choices: [string, string, string, string];
  answer: ChoiceNumber;
  explanation: string;
}

export const CIRCLED_NUMBERS: Record<ChoiceNumber, string> = {
  1: "①",
  2: "②",
  3: "③",
  4: "④",
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    number: 1,
    question: "파이썬에서 함수를 정의할 때 맨 앞에 쓰는 키워드는 무엇일까요?",
    choices: ["function", "def", "define", "return"],
    answer: 2,
    explanation:
      "파이썬 함수는 def 함수이름(매개변수): 형식으로 정의해요. return은 결과를 돌려줄 때 쓰는 말이에요.",
  },
  {
    number: 2,
    question: "다음 코드를 실행하면 무엇이 출력될까요?",
    code: `def fadd(pa, pb):
    return pa + pb

print(fadd(10, 11))`,
    choices: ["1011", "21", "pa + pb", "NameError 오류"],
    answer: 2,
    explanation:
      "괄호 안 순서대로 pa에 10, pb에 11이 들어가고(매개변수 = 인수), return이 10 + 11 = 21을 돌려줘요.",
  },
  {
    number: 3,
    question: "다음 코드를 실행하면 어떻게 될까요?",
    code: `def funca():
    nc = 5

funca()
print(nc)`,
    choices: [
      "5가 출력된다",
      "0이 출력된다",
      "None이 출력된다",
      "NameError 오류가 난다",
    ],
    answer: 4,
    explanation:
      "nc는 함수 안에서 만든 지역 변수라 함수가 끝나면 사라져요. 밖에서 쓰려면 return nc로 돌려받아 변수에 저장해야 해요.",
  },
  {
    number: 4,
    question:
      '출력이 "na값은 11 nb값은 10"이 되려면 빈칸에 무엇이 들어가야 할까요?',
    code: `na = 10
nb = 11
temp = na
na = nb
nb = ______
print("na값은", na, "nb값은", nb)`,
    choices: ["na", "nb", "temp", "na + nb"],
    answer: 3,
    explanation:
      "temp에 미리 피신시켜 둔 10을 nb에 넣어야 해요. temp ← na, na ← nb, nb ← temp의 사선(↘) 순서를 기억하세요.",
  },
  {
    number: 5,
    question: "다음 코드를 실행하면 무엇이 출력될까요?",
    code: `def persona(width=11, height=21):
    print("width=", width, "height=", height)

persona()`,
    choices: [
      "width= 11 height= 21",
      "width= 0 height= 0",
      "TypeError 오류",
      "아무것도 출력되지 않는다",
    ],
    answer: 1,
    explanation:
      "인수를 생략하면 정의할 때 정해 둔 기본값 11과 21이 쓰여요. 이것이 디폴트 매개변수예요.",
  },
];
