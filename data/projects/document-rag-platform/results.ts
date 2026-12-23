import type { Result } from "@/types/case-study"

export const results: Result[] = [
  {
    title: "구조 보정 전후",
    finding: "답변 완전성이 0.64에서 0.74로 올랐습니다. 리랭커를 켜면 0.75에서 0.79로 올랐고, 답변을 거절한 질문은 3개에서 0개가 됐습니다.",
    condition: "법령·규정 94건, 같은 질문 56개, 벡터·그래프 혼합 검색. 리랭커를 켠 결과는 두 문항 정도의 차이라 크지 않습니다.",
  },
  {
    title: "LightRAG와 LinearRAG",
    finding: "근거 검색(context recall)은 0.970과 0.900, 답변 정확도는 0.807과 0.750입니다.",
    condition: "법령·규정 94건, 같은 질문 97개와 같은 채점 모델. 답변 모델과 리랭커 사용 여부가 달라 검색 방식만의 차이로 보지 않습니다.",
  },
  {
    title: "모델 교체",
    finding: "답변 정확도는 Qwen 27B 0.853, Qwen Flash 0.879, Gemma 31B 0.854로 통계적으로 뚜렷한 차이가 없었습니다.",
    condition: "질문 97개. 추출과 답변 모델을 함께 바꿨고, Gemma는 문맥 한도가 짧아 받은 자료가 적었습니다.",
  },
  {
    title: "채점 모델 교체",
    finding: "같은 답변인데 채점 모델만 바꾸자 정확도가 0.810에서 0.705로 내려갔습니다.",
    condition: "질문 100개. 이후 비교에서는 채점 모델을 하나로 고정했습니다.",
  },
]
