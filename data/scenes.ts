export type OrbMood = "normal" | "happy" | "surprised" | "sad";

export interface StageOrb {
  /** 메모리 주소 (예: "3000"). 화살표 연결의 고유 키로도 사용 */
  address: string;
  /** 구슬 안에 표시할 값 */
  value: string;
  /** 표정: 보통(·‿·), 신남(^‿^), 놀람(°o°), 시무룩(·︵·) */
  mood?: OrbMood;
  /** 새로 등장했거나 강조할 때 반짝임 */
  highlight?: boolean;
  /** 하이파이브 연출 여부 */
  highFive?: boolean;
  /** 아무도 가리키지 않아 흐려진 상태 */
  faded?: boolean;
  /** 어깨를 으쓱하는 연출 */
  shrug?: boolean;
}

export interface StageVariable {
  /** 변수 이름 (예: "na", "pa", "nc") */
  name: string;
  /** 가리키는 메모리 주소. 비어 있는 상자면 생략하거나 null */
  targetAddress?: string | null;
  /** 현재 단계에서 강조할 변수 상자 */
  highlight?: boolean;
  /** 빈 칸 오류(핑크 흔들림) 강조 */
  errorShake?: boolean;
}

export interface StageNamespace {
  /** 이름공간 식별자 (예: "global", "fadd") */
  id: string;
  /** 상단 라벨 (예: "namespace global", "namespace fadd") */
  label: string;
  /** 등장/유지/퇴장 상태 */
  state?: "active" | "entering" | "exiting";
  /** 이름공간 안의 변수 목록 */
  variables: StageVariable[];
}

export interface FlyingNote {
  /** 단계 내 고유 식별자 */
  id: string;
  /** 알약에 표시할 주소 (예: "→3000") */
  label: string;
  /** 출발 변수 ("이름공간id:변수명", 예: "global:na") */
  from: string;
  /** 도착 변수 ("이름공간id:변수명", 예: "fadd:pa") */
  to: string;
  /** 순차 이동을 위한 지연 시간(ms) */
  delayMs?: number;
}

export interface SceneRewindState {
  /** 되감기까지 대기 시간(ms) */
  delayMs: number;
  /** 되감기 후 구슬 상태 */
  orbs: StageOrb[];
  /** 되감기 후 이름공간 상태 */
  namespaces: StageNamespace[];
  /** 되감기 후 말풍선(생략 시 숨김) */
  speechBubble?: string;
}

export interface CodeLinePatch {
  /** 지정한 줄 아래에 새 줄을 삽입 */
  insertAfterLine?: {
    line: number;
    text: string;
  };
  /** 지정한 1-based 줄 번호의 텍스트를 교체 */
  replaceLines?: Record<number, string>;
  /** 숨길(삭제할) 1-based 줄 번호 목록 */
  removeLines?: number[];
}

export interface StageFunctionBadge {
  /** 전역 공간에 등록된 함수 이름 (예: "funca", "persona") */
  name: string;
  /** 현재 단계에서 반짝이며 강조될지 여부 */
  highlight?: boolean;
}

export interface CallStackFrame {
  /** 프레임 고유 ID */
  id: string;
  /** 표시할 함수 이름 */
  label: string;
  /** 프레임 상태 */
  state?: "active" | "entering" | "exiting" | "waiting";
  /** 대기 중인 줄 안내 책갈피 (예: "9줄에서 대기") */
  bookmark?: string;
}

export interface DefaultBench {
  /** 대기석 라벨 (기본값: "기본값 대기석") */
  label?: string;
  /** 대기석에 앉아 있는 기본값 구슬들 */
  orbs: StageOrb[];
  /** 신나서 점프하는 연출 */
  jumping?: boolean;
}

export interface SceneStep {
  /** 코드에서 하늘색 빛 띠로 강조할 1-based 줄 번호 배열 */
  activeLines: number[];
  /** 무대 아래 한 줄 자막 */
  caption: string;
  /** 메모리 줄에 놓일 값 구슬 목록 */
  orbs: StageOrb[];
  /** 무대에 표시할 이름공간 상자 목록 */
  namespaces: StageNamespace[];
  /** 이 단계에서 상자 사이를 날아가는 주소 쪽지 */
  flyingNotes?: FlyingNote[];
  /** 출력 칸에 표시할 문자열 */
  output?: string;
  /** 출력 칸 오류 스타일(핑크) 여부 */
  isError?: boolean;
  /** 무대 상단에 띄울 말풍선 */
  speechBubble?: string;
  /** 일정 시간 뒤 이전 상태로 되감는 연출 */
  rewindTo?: SceneRewindState;
  /** 코드 줄 옆에 사선(↘) 강조를 표시할 줄 번호 범위 [시작, 끝] */
  codeDiagonalLines?: [number, number];
  /** 이 단계에서만 코드를 수정·삽입해 보여줄 때 사용 */
  codePatch?: CodeLinePatch;
  /** 전역 공간에 걸린 함수 이름표 목록 */
  globalBadges?: StageFunctionBadge[];
  /** 아래에서 위로 쌓이는 호출 탑 프레임 목록 (0번이 바닥) */
  callStack?: CallStackFrame[];
  /** 호출 탑이 비었을 때 반짝이는 완료 문구 */
  stackCompleteBanner?: string;
  /** 기본값 대기석 */
  defaultBench?: DefaultBench;
}

export interface AnimationScene {
  id: string;
  title: string;
  tag: string;
  code: string;
  addressNote?: string;
  stepDurationMs?: number;
  steps: SceneStep[];
}

export const ANIMATION_SCENES: AnimationScene[] = [
  {
    id: "scene-1",
    title: "함수가 불리면 생기고, 돌려주고, 사라진다",
    tag: "장면 1 / 5",
    addressNote: "주소 3000, 3008, 3016은 설명을 위한 예시",
    stepDurationMs: 1800,
    code: `def fadd(pa, pb):
    nc = pa + pb
    return nc

na = 10
nb = 11
nc = fadd(na, nb)
print(nc)`,
    steps: [
      {
        activeLines: [5, 6],
        caption: "na는 10을, nb는 11을 가리켜요.",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000", highlight: true },
              { name: "nb", targetAddress: "3008", highlight: true },
            ],
          },
        ],
      },
      {
        activeLines: [7],
        caption: "함수가 불리면 함수 전용 공간이 생겨요.",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
            ],
          },
          {
            id: "fadd",
            label: "namespace fadd",
            state: "entering",
            variables: [
              { name: "pa", targetAddress: null },
              { name: "pb", targetAddress: null },
            ],
          },
        ],
      },
      {
        activeLines: [1],
        caption: "pa = na, pb = nb. 괄호 안 순서대로 1대1로 들어가요.",
        orbs: [
          { address: "3000", value: "10", mood: "happy", highlight: true },
          { address: "3008", value: "11", mood: "happy", highlight: true },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
            ],
          },
          {
            id: "fadd",
            label: "namespace fadd",
            state: "active",
            variables: [
              { name: "pa", targetAddress: "3000", highlight: true },
              { name: "pb", targetAddress: "3008", highlight: true },
            ],
          },
        ],
        flyingNotes: [
          {
            id: "note-na-pa",
            label: "→3000",
            from: "global:na",
            to: "fadd:pa",
            delayMs: 0,
          },
          {
            id: "note-nb-pb",
            label: "→3008",
            from: "global:nb",
            to: "fadd:pb",
            delayMs: 550,
          },
        ],
      },
      {
        activeLines: [2],
        caption: "pa + pb를 계산해 지역 변수 nc에 담아요.",
        orbs: [
          { address: "3000", value: "10", mood: "happy", highFive: true },
          { address: "3008", value: "11", mood: "happy", highFive: true },
          { address: "3016", value: "21", mood: "surprised", highlight: true },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
            ],
          },
          {
            id: "fadd",
            label: "namespace fadd",
            state: "active",
            variables: [
              { name: "pa", targetAddress: "3000" },
              { name: "pb", targetAddress: "3008" },
              { name: "nc", targetAddress: "3016", highlight: true },
            ],
          },
        ],
      },
      {
        activeLines: [3],
        caption: "return nc. 사라지기 전에 결과를 돌려줘요.",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "normal" },
          { address: "3016", value: "21", mood: "normal", highlight: true },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
              { name: "nc", targetAddress: "3016", highlight: true },
            ],
          },
          {
            id: "fadd",
            label: "namespace fadd",
            state: "active",
            variables: [
              { name: "pa", targetAddress: "3000" },
              { name: "pb", targetAddress: "3008" },
              { name: "nc", targetAddress: "3016" },
            ],
          },
        ],
        flyingNotes: [
          {
            id: "note-return-nc",
            label: "→3016",
            from: "fadd:nc",
            to: "global:nc",
            delayMs: 0,
          },
        ],
      },
      {
        activeLines: [3],
        caption: "함수가 끝나면 지역 변수는 사라져요.",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "normal" },
          { address: "3016", value: "21", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
              { name: "nc", targetAddress: "3016", highlight: true },
            ],
          },
          {
            id: "fadd",
            label: "namespace fadd",
            state: "exiting",
            variables: [
              { name: "pa", targetAddress: null },
              { name: "pb", targetAddress: null },
              { name: "nc", targetAddress: null },
            ],
          },
        ],
      },
      {
        activeLines: [8],
        caption: "global의 nc는 남아 있어서 21이 출력돼요.",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "normal" },
          { address: "3016", value: "21", mood: "happy", highlight: true },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
              { name: "nc", targetAddress: "3016", highlight: true },
            ],
          },
        ],
        output: "21",
      },
    ],
  },
  {
    id: "scene-2",
    title: "temp로 맞바꾸기",
    tag: "장면 2 / 5",
    addressNote: "주소 3000, 3008은 설명을 위한 예시",
    stepDurationMs: 1800,
    code: `na = 10
nb = 11
temp = na
na = nb
nb = temp
print("na값은", na, "nb값은", nb)`,
    steps: [
      {
        activeLines: [1, 2],
        caption: "na와 nb를 맞바꿔 볼까요?",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000", highlight: true },
              { name: "nb", targetAddress: "3008", highlight: true },
            ],
          },
        ],
      },
      {
        activeLines: [],
        caption: "temp 없이 덮어쓰면 10을 잃어버려요!",
        speechBubble: "temp 없이 na = nb부터 하면?",
        orbs: [
          { address: "3000", value: "10", mood: "sad", faded: true },
          { address: "3008", value: "11", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3008", highlight: true },
              { name: "nb", targetAddress: "3008" },
            ],
          },
        ],
        rewindTo: {
          delayMs: 800,
          speechBubble: "↺ 되감기! 다시 처음부터",
          orbs: [
            { address: "3000", value: "10", mood: "normal" },
            { address: "3008", value: "11", mood: "normal" },
          ],
          namespaces: [
            {
              id: "global",
              label: "namespace global",
              state: "active",
              variables: [
                { name: "na", targetAddress: "3000" },
                { name: "nb", targetAddress: "3008" },
              ],
            },
          ],
        },
      },
      {
        activeLines: [3],
        caption: "① 10을 temp에 피신시켜요.",
        orbs: [
          { address: "3000", value: "10", mood: "happy", highlight: true },
          { address: "3008", value: "11", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
              { name: "temp", targetAddress: "3000", highlight: true },
            ],
          },
        ],
        flyingNotes: [
          {
            id: "note-na-temp",
            label: "→3000",
            from: "global:na",
            to: "global:temp",
            delayMs: 0,
          },
        ],
      },
      {
        activeLines: [4],
        caption: "② na가 11을 가리켜요.",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "happy", highlight: true },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3008", highlight: true },
              { name: "nb", targetAddress: "3008" },
              { name: "temp", targetAddress: "3000" },
            ],
          },
        ],
        flyingNotes: [
          {
            id: "note-nb-na",
            label: "→3008",
            from: "global:nb",
            to: "global:na",
            delayMs: 0,
          },
        ],
      },
      {
        activeLines: [5],
        caption: "③ nb가 temp에 맡겨 둔 10을 가리켜요.",
        orbs: [
          { address: "3000", value: "10", mood: "happy", highlight: true },
          { address: "3008", value: "11", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3008" },
              { name: "nb", targetAddress: "3000", highlight: true },
              { name: "temp", targetAddress: "3000" },
            ],
          },
        ],
        flyingNotes: [
          {
            id: "note-temp-nb",
            label: "→3000",
            from: "global:temp",
            to: "global:nb",
            delayMs: 0,
          },
        ],
      },
      {
        activeLines: [6],
        codeDiagonalLines: [3, 5],
        caption: "숫자는 그대로, 화살표(주소)만 바뀌었어요.",
        orbs: [
          { address: "3000", value: "10", mood: "happy" },
          { address: "3008", value: "11", mood: "happy" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3008", highlight: true },
              { name: "nb", targetAddress: "3000", highlight: true },
              { name: "temp", targetAddress: "3000" },
            ],
          },
        ],
        output: "na값은 11 nb값은 10",
      },
    ],
  },
  {
    id: "scene-3",
    title: "함수 안 SWAP은 왜 밖에서 안 바뀔까",
    tag: "장면 3 / 5",
    addressNote: "주소 3000, 3008은 설명을 위한 예시",
    stepDurationMs: 1800,
    code: `def funca(pa, pb):
    temp = pa
    pa = pb
    pb = temp

na = 10
nb = 11
funca(na, nb)
print("na값은", na, "nb값은", nb)`,
    steps: [
      {
        activeLines: [6, 7],
        caption: "na는 10, nb는 11.",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000", highlight: true },
              { name: "nb", targetAddress: "3008", highlight: true },
            ],
          },
        ],
      },
      {
        activeLines: [8, 1],
        caption: "함수가 불리면 pa, pb가 새로 생겨요.",
        orbs: [
          { address: "3000", value: "10", mood: "happy", highlight: true },
          { address: "3008", value: "11", mood: "happy", highlight: true },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
            ],
          },
          {
            id: "funca",
            label: "namespace funca",
            state: "entering",
            variables: [
              { name: "pa", targetAddress: "3000", highlight: true },
              { name: "pb", targetAddress: "3008", highlight: true },
            ],
          },
        ],
        flyingNotes: [
          {
            id: "s3-na-pa",
            label: "→3000",
            from: "global:na",
            to: "funca:pa",
            delayMs: 0,
          },
          {
            id: "s3-nb-pb",
            label: "→3008",
            from: "global:nb",
            to: "funca:pb",
            delayMs: 550,
          },
        ],
      },
      {
        activeLines: [2, 3, 4],
        caption: "함수 안에서만 맞바뀌었어요.",
        orbs: [
          { address: "3000", value: "10", mood: "normal" },
          { address: "3008", value: "11", mood: "normal" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
            ],
          },
          {
            id: "funca",
            label: "namespace funca",
            state: "active",
            variables: [
              { name: "pa", targetAddress: "3008", highlight: true },
              { name: "pb", targetAddress: "3000", highlight: true },
              { name: "temp", targetAddress: "3000", highlight: true },
            ],
          },
        ],
      },
      {
        activeLines: [],
        caption: "함수가 끝나면 pa, pb, temp는 사라져요.",
        orbs: [
          { address: "3000", value: "10", mood: "surprised", shrug: true },
          { address: "3008", value: "11", mood: "surprised", shrug: true },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
            ],
          },
          {
            id: "funca",
            label: "namespace funca",
            state: "exiting",
            variables: [
              { name: "pa", targetAddress: null },
              { name: "pb", targetAddress: null },
              { name: "temp", targetAddress: null },
            ],
          },
        ],
      },
      {
        activeLines: [9],
        caption: "그래서 밖에서는 바뀌지 않아요.",
        orbs: [
          { address: "3000", value: "10", mood: "sad" },
          { address: "3008", value: "11", mood: "sad" },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3000" },
              { name: "nb", targetAddress: "3008" },
            ],
          },
        ],
        output: "na값은 10 nb값은 11",
      },
      {
        activeLines: [],
        caption: "return으로 돌려받아 다시 대입하면 바뀌어요!",
        codePatch: {
          insertAfterLine: {
            line: 4,
            text: "    return pa, pb",
          },
          replaceLines: {
            8: "na, nb = funca(na, nb)",
          },
        },
        orbs: [
          { address: "3000", value: "10", mood: "happy", highlight: true },
          { address: "3008", value: "11", mood: "happy", highlight: true },
        ],
        namespaces: [
          {
            id: "global",
            label: "namespace global",
            state: "active",
            variables: [
              { name: "na", targetAddress: "3008", highlight: true },
              { name: "nb", targetAddress: "3000", highlight: true },
            ],
          },
        ],
        flyingNotes: [
          {
            id: "s3-ret-na",
            label: "→3008",
            from: "stage:topRight",
            to: "global:na",
            delayMs: 0,
          },
          {
            id: "s3-ret-nb",
            label: "→3000",
            from: "stage:topRight",
            to: "global:nb",
            delayMs: 550,
          },
        ],
        output: "na값은 11 nb값은 10",
      },
    ],
  },
  {
    id: "scene-4",
    title: "가장 나중에 불린 함수가 가장 먼저 끝난다",
    tag: "장면 4 / 5",
    stepDurationMs: 1800,
    code: `def funca():
    print("funca 함수 호출")

def funcb():
    funca()
    print("funcb 함수 호출")

def funcc():
    funcb()
    print("funcc 함수 호출")

funcc()`,
    steps: [
      {
        activeLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        caption: "def는 이름만 등록해요. 아직 실행하지 않아요.",
        orbs: [],
        namespaces: [],
        globalBadges: [
          { name: "funca", highlight: true },
          { name: "funcb", highlight: true },
          { name: "funcc", highlight: true },
        ],
        callStack: [],
      },
      {
        activeLines: [12],
        caption: "funcc()를 부르면 funcc가 실행을 시작해요.",
        orbs: [],
        namespaces: [],
        globalBadges: [
          { name: "funca" },
          { name: "funcb" },
          { name: "funcc", highlight: true },
        ],
        callStack: [{ id: "funcc", label: "funcc", state: "entering" }],
      },
      {
        activeLines: [9],
        caption: "funcc는 9줄에서 멈추고 funcb를 불러요.",
        orbs: [],
        namespaces: [],
        globalBadges: [
          { name: "funca" },
          { name: "funcb", highlight: true },
          { name: "funcc" },
        ],
        callStack: [
          {
            id: "funcc",
            label: "funcc",
            state: "waiting",
            bookmark: "9줄에서 대기",
          },
          { id: "funcb", label: "funcb", state: "entering" },
        ],
      },
      {
        activeLines: [5],
        caption: "funcb도 5줄에서 멈추고 funca를 불러요.",
        orbs: [],
        namespaces: [],
        globalBadges: [
          { name: "funca", highlight: true },
          { name: "funcb" },
          { name: "funcc" },
        ],
        callStack: [
          {
            id: "funcc",
            label: "funcc",
            state: "waiting",
            bookmark: "9줄에서 대기",
          },
          {
            id: "funcb",
            label: "funcb",
            state: "waiting",
            bookmark: "5줄에서 대기",
          },
          { id: "funca", label: "funca", state: "entering" },
        ],
      },
      {
        activeLines: [2],
        caption: "맨 위의 funca가 가장 먼저 끝나고 사라져요.",
        orbs: [],
        namespaces: [],
        globalBadges: [
          { name: "funca" },
          { name: "funcb" },
          { name: "funcc" },
        ],
        callStack: [
          {
            id: "funcc",
            label: "funcc",
            state: "waiting",
            bookmark: "9줄에서 대기",
          },
          {
            id: "funcb",
            label: "funcb",
            state: "waiting",
            bookmark: "5줄에서 대기",
          },
          { id: "funca", label: "funca", state: "exiting" },
        ],
        output: "funca 함수 호출",
      },
      {
        activeLines: [6],
        caption: "funcb는 멈췄던 5줄의 다음 줄(6줄)부터 이어서 실행해요.",
        orbs: [],
        namespaces: [],
        globalBadges: [
          { name: "funca" },
          { name: "funcb", highlight: true },
          { name: "funcc" },
        ],
        callStack: [
          {
            id: "funcc",
            label: "funcc",
            state: "waiting",
            bookmark: "9줄에서 대기",
          },
          { id: "funcb", label: "funcb", state: "exiting" },
        ],
        output: `funca 함수 호출
funcb 함수 호출`,
      },
      {
        activeLines: [10],
        caption: "funcc도 9줄의 다음 줄(10줄)로 돌아와 끝나요.",
        orbs: [],
        namespaces: [],
        globalBadges: [
          { name: "funca" },
          { name: "funcb" },
          { name: "funcc", highlight: true },
        ],
        callStack: [{ id: "funcc", label: "funcc", state: "exiting" }],
        stackCompleteBanner: "가장 나중에 불린 함수가 가장 먼저 끝나요",
        output: `funca 함수 호출
funcb 함수 호출
funcc 함수 호출`,
      },
    ],
  },
  {
    id: "scene-5",
    title: "인수가 없으면 기본값이 들어간다",
    tag: "장면 5 / 5",
    addressNote: "주소 3000, 3008, 3016, 3024는 설명을 위한 예시",
    stepDurationMs: 1800,
    code: `def persona(width=11, height=21):
    print("width=", width, "height=", height)

persona(10, 20)
persona()`,
    steps: [
      {
        activeLines: [1],
        caption: "width와 height에는 기본값 11, 21이 미리 정해져 있어요.",
        orbs: [],
        namespaces: [],
        globalBadges: [{ name: "persona", highlight: true }],
        defaultBench: {
          label: "기본값 대기석",
          orbs: [
            { address: "3000", value: "11", mood: "normal" },
            { address: "3008", value: "21", mood: "normal" },
          ],
        },
      },
      {
        activeLines: [4],
        caption: "인수를 넘기면 넘긴 값이 먼저 쓰여요.",
        globalBadges: [{ name: "persona" }],
        orbs: [
          { address: "3016", value: "10", mood: "happy", highlight: true },
          { address: "3024", value: "20", mood: "happy", highlight: true },
        ],
        namespaces: [
          {
            id: "persona",
            label: "namespace persona",
            state: "entering",
            variables: [
              { name: "width", targetAddress: "3016", highlight: true },
              { name: "height", targetAddress: "3024", highlight: true },
            ],
          },
        ],
        defaultBench: {
          label: "기본값 대기석",
          orbs: [
            { address: "3000", value: "11", mood: "sad" },
            { address: "3008", value: "21", mood: "sad" },
          ],
        },
      },
      {
        activeLines: [2],
        caption: "넘긴 10과 20이 출력돼요.",
        globalBadges: [{ name: "persona" }],
        orbs: [
          { address: "3016", value: "10", mood: "happy" },
          { address: "3024", value: "20", mood: "happy" },
        ],
        namespaces: [
          {
            id: "persona",
            label: "namespace persona",
            state: "exiting",
            variables: [
              { name: "width", targetAddress: null },
              { name: "height", targetAddress: null },
            ],
          },
        ],
        defaultBench: {
          label: "기본값 대기석",
          orbs: [
            { address: "3000", value: "11", mood: "normal" },
            { address: "3008", value: "21", mood: "normal" },
          ],
        },
        output: "width= 10 height= 20",
      },
      {
        activeLines: [5],
        caption: "인수를 생략하면 기본값이 자동으로 들어가요.",
        globalBadges: [{ name: "persona" }],
        orbs: [],
        namespaces: [
          {
            id: "persona",
            label: "namespace persona",
            state: "entering",
            variables: [
              { name: "width", targetAddress: "3000", highlight: true },
              { name: "height", targetAddress: "3008", highlight: true },
            ],
          },
        ],
        defaultBench: {
          label: "기본값 대기석",
          jumping: true,
          orbs: [
            { address: "3000", value: "11", mood: "happy", highlight: true },
            { address: "3008", value: "21", mood: "happy", highlight: true },
          ],
        },
      },
      {
        activeLines: [2],
        caption: "그래서 11과 21이 출력돼요.",
        globalBadges: [{ name: "persona" }],
        orbs: [],
        namespaces: [
          {
            id: "persona",
            label: "namespace persona",
            state: "exiting",
            variables: [
              { name: "width", targetAddress: null },
              { name: "height", targetAddress: null },
            ],
          },
        ],
        defaultBench: {
          label: "기본값 대기석",
          orbs: [
            { address: "3000", value: "11", mood: "happy" },
            { address: "3008", value: "21", mood: "happy" },
          ],
        },
        output: `width= 10 height= 20
width= 11 height= 21`,
      },
      {
        activeLines: [],
        caption: "기본값이 없는데 인수를 생략하면 칸이 비어서 TypeError가 나요.",
        codePatch: {
          replaceLines: {
            1: "def persona(width, height):",
          },
          removeLines: [4],
        },
        globalBadges: [{ name: "persona" }],
        orbs: [],
        namespaces: [
          {
            id: "persona",
            label: "namespace persona",
            state: "active",
            variables: [
              { name: "width", targetAddress: null, errorShake: true },
              { name: "height", targetAddress: null, errorShake: true },
            ],
          },
        ],
        output:
          "TypeError: persona() missing 2 required positional arguments: 'width' and 'height'",
        isError: true,
      },
    ],
  },
];

export function getAnimationScene(id: string): AnimationScene | undefined {
  return ANIMATION_SCENES.find((scene) => scene.id === id);
}
