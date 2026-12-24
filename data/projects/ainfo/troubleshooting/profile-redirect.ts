import type { TroubleshootingCase } from "@/types/case-study"

export const profileRedirect: TroubleshootingCase = {
  category: "화면",
  title: "프로필을 저장해도 화면이 넘어가지 않음",
  problem: "저장 버튼을 눌러도 수정 화면에 머물렀습니다.",
  steps: [
    {
      label: "원인",
      body: "안내 문구를 띄우는 함수가 정의되지 않은 변수를 써서 오류가 났고, 그 뒤의 화면 이동 코드까지 실행되지 않았습니다.",
    },
    {
      label: "해결",
      format: "markdown",
      body: "필요한 요소를 함수 안에서 찾도록 고쳤습니다. 안내는 `alert()`으로 바꾸고 이동 전 대기 시간도 1.5초에서 0.5초로 줄였습니다.",
    },
  ],
}
