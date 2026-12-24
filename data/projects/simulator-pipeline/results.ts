import type { Result } from "@/types/case-study"

export const results: Result[] = [
  {
    title: "변환한 값 대조",
    finding: "측정값 2,304,900개를 대조해 불일치 0건을 확인했습니다.",
    condition: "발표한 포스터 기준. 원본과 저장한 결과를 값 하나씩 비교했습니다.",
  },
  {
    title: "구성 변화",
    finding: "합성 확장 조건 20개를 모두 통과했습니다.",
    condition: "실제 운전이 아니라 태그 구성이 바뀌는 상황을 만들어 시험했습니다.",
  },
  {
    title: "Long과 Wide 조회",
    finding: "같은 태그를 여러 실행에서 조회할 때 Wide가 Long보다 3.41배 걸렸습니다.",
    condition: "이 방식으로 조회했을 때의 결과입니다. 조회 방식에 따라 유리한 구조가 달라집니다.",
  },
  {
    title: "태그가 다른 Wide 테이블로 옮겨 가는 문제",
    finding: "계통별로 고정해 나누면 옮겨 가는 비율은 11.1%로 줄지만, 테이블 수는 2.67배로 늘었습니다.",
    condition: "합성 데이터로 시험했습니다. 작은 계통들을 열 상한까지 묶은 것이 옮겨 가는 주된 원인이었습니다.",
  },
]
