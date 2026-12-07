export interface MemoryRow {
  variable: string;
  address: string;
  value: string;
}

export interface CallStaircase {
  calls: string[];
  returns: string[];
}

export interface DiagonalFlow {
  title: string;
  lines: {
    left: string;
    right: string;
    note: string;
  }[];
}

export interface TableRow {
  cells: string[];
}

export interface AccordionItem {
  title: string;
  description?: string;
  code?: string;
  output?: string;
  isError?: boolean;
}

export type LearnBlock =
  | {
      type: "text";
      heading?: string;
      items: string[];
    }
  | {
      type: "pills";
      heading?: string;
      items: string[];
    }
  | {
      type: "code";
      title?: string;
      code: string;
      output?: string;
      isError?: boolean;
      staircase?: CallStaircase;
      diagonalFlow?: DiagonalFlow;
    }
  | {
      type: "memoryDiagram";
      rows: MemoryRow[];
      caption: string;
    }
  | {
      type: "table";
      heading?: string;
      columns: string[];
      rows: TableRow[];
      firstColStyle?: "default" | "pinkCodeBadge";
    }
  | {
      type: "accordion";
      items: AccordionItem[];
    }
  | {
      type: "animation";
      sceneId: string;
    };

export interface LearnSection {
  id: string;
  tag: string;
  title: string;
  blocks: LearnBlock[];
  remember?: string;
}

export const LEARN_PAGE_META = {
  title: "파이썬 함수",
  subtitle: "6~7장 함수 정리 · 천천히 읽고 마지막에 퀴즈를 풀어 보세요",
  ctaLabel: "퀴즈 풀러 가기",
  ctaHref: "/quiz",
} as const;

export const LEARN_SECTIONS: LearnSection[] = [
  {
    id: "section-1",
    tag: "1절",
    title: "함수 정의와 호출",
    blocks: [
      {
        type: "text",
        items: [
          "함수는 반복되는 명령어 묶음에 이름을 붙여 두고, 필요할 때마다 이름으로 불러서(호출) 다시 쓰는 구조다.",
          "파이썬이 기본으로 주는 내장 함수(print(), input(), len())와 내가 직접 만드는 사용자 정의 함수가 있다.",
        ],
      },
      {
        type: "code",
        title: "형식",
        code: `# 1. 함수 정의
def 함수이름(매개변수1, 매개변수2):
    실행할 명령어
    return 반환값   # 돌려줄 값이 없으면 생략 가능 (생략하면 None 반환)

# 2. 함수 호출
결과변수 = 함수이름(인수1, 인수2)`,
      },
      {
        type: "pills",
        heading: "꼭 필요한 문법 요소 5가지",
        items: [
          "def 키워드",
          "함수 이름",
          "괄호 () (매개변수가 없어도 생략 불가)",
          "콜론 :",
          "들여쓰기된 코드 블록",
        ],
      },
      {
        type: "text",
        heading: "매개변수와 인수",
        items: [
          "정의부의 매개변수는 L-value(값을 받는 쪽), 호출부의 인수는 R-value(값을 주는 쪽)로, 둘은 대입(=) 관계다. 매개변수 = 인수.",
          "정의부와 호출부가 떨어져 있어 = 기호를 직접 쓰지 못하는 대신, 괄호 안의 위치(순서)에 따라 1대1로 대입된다. 여러 값은 쉼표(,)로 구분하고, 기본적으로 인수와 매개변수의 개수가 같아야 한다.",
        ],
      },
      {
        type: "code",
        title: "예제",
        code: `def fadd(pa, pb):
    return pa + pb

na = 10
nb = 11
nc = fadd(na, nb)
print(nc)`,
        output: "21",
      },
    ],
    remember: "매개변수 = 인수. 괄호 안의 순서대로 1대1로 들어간다.",
  },
  {
    id: "section-2",
    tag: "2절",
    title: "변수는 값이 아니라 주소를 저장한다",
    blocks: [
      {
        type: "text",
        items: [
          "파이썬이 실행되면 10, 11 같은 상수 데이터가 메인 메모리의 어떤 주소(예: 3000, 3008)에 저장되고, 변수는 값 자체가 아니라 그 데이터가 저장된 메모리 주소값을 저장한다.",
          "대입(pa = na): 주소값만 복사되어 두 변수가 같은 데이터를 가리킨다. 모든 변수가 주소값을 저장하므로 정수·실수·문자열 등 자료형에 관계없이 하나의 변수에 자유롭게 대입할 수 있다.",
          "연산·출력(pa + pb, print(pa)): 주소값이 아니라 그 주소가 가리키는 실제 데이터 값을 꺼내 계산하거나 출력한다.",
        ],
      },
      {
        type: "memoryDiagram",
        rows: [
          { variable: "na", address: "3000", value: "10" },
          { variable: "nb", address: "3008", value: "11" },
        ],
        caption: "주소 3000, 3008은 설명을 위한 예시",
      },
    ],
    remember:
      "변수는 주소를 저장하고, 계산·출력할 때는 그 주소의 실제 값을 꺼내 쓴다.",
  },
  {
    id: "section-3",
    tag: "3절",
    title: "지역 변수의 소멸과 return",
    blocks: [
      {
        type: "text",
        items: [
          "함수 안에서 만든 변수는 함수 전용 공간(namespace 함수이름)에 생기는 지역 변수다.",
          "생존 기간: 함수가 호출될 때 생기고, 실행이 끝나면 바로 사라진다. 그래서 함수 안에서 계산한 변수를 돌려받지 않고 밖에서 출력하면 NameError가 난다.",
        ],
      },
      {
        type: "code",
        title: "예제 · 지역 변수 접근 오류",
        code: `def fadd(a, b):
    nc = a + b

fadd(10, 11)
print(nc)`,
        output: "NameError: name 'nc' is not defined",
        isError: true,
      },
      {
        type: "text",
        heading: "return의 역할",
        items: [
          '함수가 끝나 사라지기 전에 작업 결과(주소값)를 호출한 자리로 넘겨준다. "죽기 전에 남기는 유산". 호출한 쪽에서는 이 값을 변수로 받아 저장해야 한다.',
        ],
      },
      {
        type: "code",
        title: "예제 · return으로 값 돌려받기",
        code: `def fadd(a, b):
    nc = a + b
    return nc

nc = fadd(10, 11)
print(nc)`,
        output: "21",
      },
      {
        type: "text",
        heading: "동명이인 변수",
        items: [
          "함수 밖(전역)의 a, b, nc와 함수 안의 a, b, nc는 이름이 같아도 서로 다른 이름공간에 있고 생존 기간도 다른 별개의 변수다.",
        ],
      },
      {
        type: "animation",
        sceneId: "scene-1",
      },
    ],
    remember:
      "함수가 끝나면 지역 변수는 사라진다. 결과가 필요하면 return으로 돌려받아 변수에 저장한다.",
  },
  {
    id: "section-4",
    tag: "4절",
    title: "호출 순서와 중첩 호출",
    blocks: [
      {
        type: "text",
        items: [
          "선(先) 정의, 후(後) 호출: 파이썬은 코드를 위에서 아래로 읽으므로 def로 먼저 정의한 뒤 호출해야 한다. 정의하기 전에 호출하면 NameError가 난다.",
        ],
      },
      {
        type: "code",
        title: "예제 · 정의 전 호출 오류",
        code: `print(myabs(-3))

def myabs(n):
    if n < 0:
        return -n
    return n`,
        output: "NameError: name 'myabs' is not defined",
        isError: true,
      },
      {
        type: "text",
        heading: "호출될 때 실행",
        items: [
          'def를 읽을 때는 "이런 함수가 있다"는 정보만 전역 공간에 등록하고 실행하지 않는다. 이름으로 호출될 때 비로소 실행된다. "함수는 김춘수의 꽃처럼 이름이 불렸을 때만 함수가 된다."',
        ],
      },
      {
        type: "text",
        heading: "중첩 호출",
        items: [
          "funcc() → funcb() → funca() 순서로 호출하면, 가장 안쪽의 funca()가 먼저 끝난 뒤 제어권이 호출한 줄의 다음 줄로 거꾸로 돌아온다.",
        ],
      },
      {
        type: "code",
        title: "예제 · 중첩 호출",
        code: `def funca():
    print("funca 함수 호출")

def funcb():
    funca()
    print("funcb 함수 호출")

def funcc():
    funcb()
    print("funcc 함수 호출")

funcc()`,
        output: `funca 함수 호출
funcb 함수 호출
funcc 함수 호출`,
        staircase: {
          calls: ["funcc 호출", "funcb 호출", "funca 호출"],
          returns: ["funca 끝", "funcb 끝", "funcc 끝"],
        },
      },
      {
        type: "animation",
        sceneId: "scene-4",
      },
    ],
    remember:
      "먼저 정의하고 나중에 호출한다. 가장 나중에 불린 함수가 가장 먼저 끝난다.",
  },
  {
    id: "section-5",
    tag: "5절",
    title: "두 변수의 값을 맞바꾸는 SWAP",
    blocks: [
      {
        type: "text",
        items: ["먼저 잘못된 SWAP: 덮어쓰기 때문에 na의 10이 사라진다."],
      },
      {
        type: "code",
        title: "잘못된 SWAP",
        code: `na = 10
nb = 11
na = nb   # na=11, nb=11 (기존 na의 10이 덮어쓰여 사라짐)
nb = na   # na=11, nb=11
print("na값은", na, "nb값은", nb)`,
        output: "na값은 11 nb값은 11",
      },
      {
        type: "text",
        items: [
          "표준 SWAP 공식(temp 변수, 꼭 외우기): 덮어쓰기 전에 기존 na의 값을 임시 변수 temp에 피신시킨 뒤 바꾼다.",
        ],
      },
      {
        type: "code",
        title: "표준 SWAP 공식 (temp 변수)",
        code: `na = 10
nb = 11

temp = na   # ① temp=10, na=10
na = nb     # ② na=11, nb=11
nb = temp   # ③ na=11, nb=10 (피신시킨 temp를 대입)

print("na값은", na, "nb값은", nb)`,
        output: "na값은 11 nb값은 10",
        diagonalFlow: {
          title: "사선 이동 패턴 (↘)",
          lines: [
            { left: "temp", right: "na", note: "① 피신" },
            { left: "na", right: "nb", note: "② 덮어쓰기" },
            { left: "nb", right: "temp", note: "③ 되찾기" },
          ],
        },
      },
      {
        type: "animation",
        sceneId: "scene-2",
      },
      {
        type: "text",
        items: [
          "사선 이동 패턴: 윗줄의 오른쪽(R-value)이 다음 줄의 왼쪽(L-value)으로 내려오는 ↘ 모양이다(temp ← na, na ← nb, nb ← temp). 누적합(total = total + sb)처럼 공식으로 익힌다.",
          "정렬과의 관계: 선택 정렬, 버블 정렬, 삽입 정렬 등 모든 정렬은 두 값의 크기를 비교해 SWAP을 되풀이하므로, SWAP을 알아야 정렬을 이해할 수 있다.",
        ],
      },
      {
        type: "text",
        items: [
          "파이썬만의 간편 SWAP(다중 대입): 파이썬이 안에서 temp 역할을 대신 처리한다.",
        ],
      },
      {
        type: "code",
        title: "파이썬 간편 SWAP",
        code: `na = 10
nb = 11
nb, na = na, nb
print('na=', na, 'nb=', nb)`,
        output: "na= 11 nb= 10",
      },
      {
        type: "text",
        items: [
          "temp 방식을 배우는 이유: 모든 프로그래밍 언어에 공통인 자료구조와 알고리즘의 기본 원리이기 때문이다.",
          "메모리로 보면: temp, na, nb가 숫자를 복사하는 게 아니라, 상수가 저장된 주소(3000, 3008)를 서로 맞바꿔 가리킨다.",
        ],
      },
      {
        type: "text",
        heading: "SWAP을 함수로 만들면 왜 안 바뀔까",
        items: [],
      },
      {
        type: "code",
        title: "함수 안 SWAP (밖에 반영되지 않음)",
        code: `def funca(pa, pb):
    temp = pa
    pa = pb
    pb = temp

na = 10
nb = 11
funca(na, nb)
print("na값은", na, "nb값은", nb)`,
        output: "na값은 10 nb값은 11",
      },
      {
        type: "animation",
        sceneId: "scene-3",
      },
      {
        type: "text",
        items: [
          "함수가 호출되면 namespace funca 안에 지역 변수 pa, pb, temp가 새로 생기고, 그 안에서만 주소가 맞바뀐다. 함수가 끝나면 namespace funca는 통째로 사라지고, namespace global의 na와 nb는 원래 주소 그대로 남는다.",
          "매개변수 이름을 def funca(na, nb):처럼 전역 변수와 똑같이 써도 서로 다른 이름공간의 동명이인이라 결과는 똑같이 바뀌지 않는다.",
        ],
      },
      {
        type: "table",
        heading: "전역 변수 vs 지역 변수",
        columns: ["구분", "전역 변수", "지역 변수"],
        rows: [
          {
            cells: [
              "이름공간",
              "namespace global (전역 이름공간)",
              "namespace 함수이름 (지역 이름공간)",
            ],
          },
          {
            cells: ["정의 위치", "함수 밖", "함수 안 (매개변수 포함)"],
          },
          {
            cells: [
              "생존 기간",
              "프로그램 시작 시 생성 ~ 종료 시 소멸",
              "함수 호출 시 생성 ~ 함수 종료 시 소멸",
            ],
          },
          {
            cells: [
              "유효 범위",
              "프로그램 전체와 모든 함수에서 접근 가능",
              "자신이 생긴 함수 안에서만 접근 가능",
            ],
          },
        ],
      },
      {
        type: "text",
        items: [
          "함수의 SWAP 결과를 밖에 반영하는 방법 2가지: ① 바뀐 두 값을 return으로 함께 돌려받아 다시 대입한다. ② 리스트를 매개변수로 넘겨 안의 요소를 SWAP한다(자료구조 부분에서 더 배움).",
        ],
      },
      {
        type: "code",
        title: "return으로 SWAP 결과 돌려받기",
        code: `def funca(pa, pb):
    temp = pa
    pa = pb
    pb = temp
    return pa, pb

na = 10
nb = 11
na, nb = funca(na, nb)
print("na값은", na, "nb값은", nb)`,
        output: "na값은 11 nb값은 10",
      },
    ],
    remember:
      "temp → 덮어쓰기 → temp에서 되찾기. 함수 안 SWAP은 return으로 돌려받아야 밖에 반영된다.",
  },
  {
    id: "section-6",
    tag: "6절",
    title: "디폴트 매개변수와 함수 오버로딩",
    blocks: [
      {
        type: "text",
        items: ["매개변수가 2개인 함수를 인수 없이 부르면 오류가 난다."],
      },
      {
        type: "code",
        title: "예제 · 인수 부족 오류",
        code: `def persona(width, height):
    print("width=", width, "height=", height)

persona()`,
        output:
          "TypeError: persona() missing 2 required positional arguments: 'width' and 'height'",
        isError: true,
      },
      {
        type: "text",
        items: [
          "함수 오버로딩: 이름은 같고 매개변수 개수만 다른 함수를 여러 개 정의하는 기법(persona(width, height)와 persona()를 함께 정의). 파이썬의 일반 함수는 오버로딩을 지원하지 않으므로, 여러 인수 개수에 대응하려면 디폴트 매개변수를 쓴다. (클래스를 만들 때 객체 생성과 메서드에서 많이 쓰인다.)",
          "디폴트 매개변수: 정의할 때 매개변수에 기본값을 미리 정해 두면, 인수를 넘기면 넘긴 값이 먼저 쓰이고, 인수를 생략하면 기본값이 자동으로 쓰인다.",
        ],
      },
      {
        type: "code",
        title: "예제 · 디폴트 매개변수",
        code: `def persona(width=11, height=21):
    print("width=", width, "height=", height)

persona(10, 20)
persona()`,
        output: `width= 10 height= 20
width= 11 height= 21`,
      },
      {
        type: "animation",
        sceneId: "scene-5",
      },
      {
        type: "code",
        title: "예제 · 리스트 기본값",
        code: `def fget(nums=[0]):
    return nums

print(fget())
print(fget([1, 2, 3]))`,
        output: `[0]
[1, 2, 3]`,
      },
    ],
    remember: "넘긴 인수가 있으면 인수, 없으면 기본값.",
  },
  {
    id: "section-7",
    tag: "7절",
    title: "꼭 구분해야 할 오류 3가지",
    blocks: [
      {
        type: "table",
        columns: ["오류 메시지", "원인", "해결"],
        firstColStyle: "pinkCodeBadge",
        rows: [
          {
            cells: [
              "NameError: name 'nc' is not defined",
              "함수 안 지역 변수를 return으로 돌려받지 않고 함수 밖에서 씀",
              "함수 끝에서 return nc로 돌려주고 호출한 쪽에서 변수로 받기",
            ],
          },
          {
            cells: [
              "NameError: name 'myabs' is not defined",
              "함수를 def로 정의하기 전에 위쪽에서 먼저 호출함",
              "def 부분을 호출보다 위로 옮기기(선 정의, 후 호출)",
            ],
          },
          {
            cells: [
              "TypeError: ... missing N required positional arguments",
              "매개변수 개수보다 적은 인수로 호출함",
              "개수에 맞게 인수를 넘기거나 디폴트 매개변수 지정",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "section-8",
    tag: "8절",
    title: "수업 예제 모음",
    blocks: [
      {
        type: "accordion",
        items: [
          {
            title: "사칙연산 함수 + 입력",
            code: `def fadd(pa, pb): return pa + pb
def fsub(pa, pb): return pa - pb
def fmul(pa, pb): return pa * pb
def fdiv(pa, pb): return pa / pb

na = float(input("연산을 위한 첫 번째 값을 입력하세요."))
nb = float(input("연산을 위한 두 번째 값을 입력하세요."))
print(fadd(na, nb), fsub(na, nb), fmul(na, nb), fdiv(na, nb))`,
            output: `(7과 2를 입력했을 때)
9.0 5.0 14.0 3.5`,
          },
          {
            title: "len() 없이 문자열 길이 세기",
            description:
              "문자열을 문자들이 담긴 '큰 바구니'로 보고, for 문으로 '작은 바구니(chara)'에 한 글자씩 옮기며 횟수를 센다.",
            code: `def string_length(stb):
    count = 0
    for chara in stb:
        count = count + 1
    return count

print(string_length("python example"))`,
            output: "14",
          },
          {
            title: "0으로 나누기 처리",
            description:
              "돌려주는 값이 문자열일 수도, 실수일 수도 있지만 변수가 주소값을 저장하므로 받는 변수 하나가 둘 다 받을 수 있다.",
            code: `def fdiv(pa, pb):
    if pb == 0:
        return "0으로는 나눌 수 없음"
    else:
        return pa / pb

print(fdiv(10, 0))
print(fdiv(7, 2))`,
            output: `0으로는 나눌 수 없음
3.5`,
          },
          {
            title: "1~100까지 배수의 합",
            code: `def funca(nb):
    total = 0
    for sb in range(1, 101, 1):
        if sb % nb == 0:
            total = total + sb
    return total

na = int(input("배수의 합을 구하고자 하는 정수를 입력하세요."))
nc = funca(na)
print("100까지", na, "의 배수의 총합은", nc, "이다.")`,
            output: `(3을 입력했을 때)
100까지 3 의 배수의 총합은 1683 이다.`,
          },
          {
            title: "응용 · 피자·음료 주문 프로그램",
            description:
              "피자·음료 주문 프로그램은 주문 입력 select_menu(menu)와 주문 내역 출력·총액 계산 print_order(menu, order)를 함수로 나누고, pizza_menu와 drink_menu 데이터만 바꿔 넘겨 같은 함수를 다시 쓴다. 이렇게 중복 코드를 없애는 것이 함수를 쓰는 이유다.",
          },
        ],
      },
    ],
  },
];

