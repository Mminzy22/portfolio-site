import type { Part } from "@/types/case-study"

export const capture: Part = {
  title: "수집",
  summary: "시뮬레이터가 Redis에 덮어쓰는 값을 한 시점씩 받아 실행별로 나눠 저장합니다.",
  diagram: "simulator-pipeline/run-capture",
  steps: [
    {
      title: "시뮬레이터 찾기",
      body: "Redis 키를 보고 연결된 시뮬레이터를 찾습니다. 시뮬레이터마다 수집기를 따로 실행합니다.",
    },
    {
      title: "시작 확인",
      by: "규칙",
      body: "경과 시간이 실제로 늘어나는 것을 본 뒤에 새 실행으로 봅니다. 기다리는 동안 받은 첫 값도 버리지 않고 함께 저장합니다.",
    },
    {
      title: "한 시점씩 저장",
      by: "SQLite",
      body: "모든 태그의 값을 한꺼번에 읽어 저장합니다. 빠진 태그가 있으면 빈 값으로 채우지 않고 오류로 알립니다.",
    },
    {
      title: "끝 확인",
      by: "규칙",
      body: "종료 신호가 오면 실행을 닫습니다. 신호 없이 다음 실행이 시작되면 앞 실행은 받은 데까지 닫습니다.",
    },
    {
      title: "이어받기",
      body: "수집기를 다시 켜면 저장된 마지막 시점 다음부터 이어서 받습니다.",
    },
  ],
}
