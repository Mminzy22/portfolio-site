import type { TroubleshootingCase } from "@/types/case-study"

export const hookSetup: TroubleshootingCase = {
  category: "개발환경",
  title: "설치 스크립트가 컴퓨터마다 다르게 동작함",
  problem: "Git 훅을 설치한 뒤 터미널을 다시 열어야 명령을 찾는 문제가 있었습니다.",
  steps: [
    {
      label: "처음 고친 방법",
      body: "설치 직후 셸 설정을 다시 읽게 했습니다. Windows와 macOS의 셸을 각각 처리해야 했습니다.",
    },
    {
      label: "다시 고친 방법",
      body: "Python 도구를 빼고 이미 쓰던 Husky 하나로 합쳤습니다. 환경별 예외를 늘리는 대신 설치할 도구를 줄였습니다.",
    },
  ],
}
