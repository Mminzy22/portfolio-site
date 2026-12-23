import type { Change } from "@/types/case-study"

export const logSearch: Change = {
  area: "로그 조회",
  asIs: {
    basis: "첫 버전",
    summary: "Elasticsearch 한 곳만 조회",
    points: [
      "모든 대상에 같은 인덱스와 필드를 사용",
    ],
  },
  toBe: {
    summary: "대상에 맞는 로그 저장소를 선택",
    points: [
      "Kubernetes와 OpenStack 로그는 OpenSearch에서 조회",
      "그 밖의 장비 로그는 Elasticsearch에서 조회",
      "저장소마다 다른 필드 이름과 시간 형식은 코드가 정함",
      "서버 시스템 로그도 동시에 조회",
    ],
  },
  gain: "로그가 두 저장소에 나뉘어 있어도 한 번의 질문으로 조회합니다.",
}
