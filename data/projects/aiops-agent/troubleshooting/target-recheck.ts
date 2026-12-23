import type { TroubleshootingCase } from "@/types/case-study"

export const targetRecheck: TroubleshootingCase = {
  category: "실행",
  title: "승인한 대상이 맞는데도 실행이 막힘",
  problem: "승인 뒤 프로세스가 바뀌는 사고를 막으려고 재확인을 넣었더니, 이번에는 기준이 너무 엄격했습니다.",
  visual: {
    type: "diagram",
    id: "aiops-agent/target-recheck",
  },
  steps: [
    {
      label: "원인",
      body: "프로세스 번호는 재시작하면 바뀌고 다른 프로세스가 다시 쓸 수도 있습니다. 그렇다고 조회 결과 전체를 비교하면, 누적 CPU 시간처럼 저절로 변하는 값 때문에 같은 대상도 달라 보입니다.",
    },
    {
      label: "기준을 고친 과정",
      history: [
        {
          when: "처음",
          title: "프로세스 번호와 정보 비교",
          body: "승인 때와 실행 직전의 프로세스가 같은지 확인",
        },
        {
          when: "다음",
          title: "꼭 같아야 할 값만 비교",
          body: "번호와 전체 명령행은 필수, 소유자는 참고 정보로 분리",
        },
        {
          when: "그다음",
          title: "변하는 값은 비교에서 제외",
          body: "출력 전체 대신 대상이 그대로인지만 확인",
        },
        {
          when: "현재",
          title: "승인 때와 지금의 조회 결과를 함께 판정",
          body: "명령과 대상은 코드가, 상태가 달라졌는지는 LLM이 확인. 확인하지 못하면 실행하지 않음",
        },
      ],
    },
  ],
  remaining: "마지막 판정에 LLM을 쓰므로 틀릴 수 있습니다. 그래서 명령과 대상이 승인한 내용과 같은지는 코드가 따로 확인합니다.",
}
