import type { TroubleshootingCase } from "@/types/case-study"

export const emailDelay: TroubleshootingCase = {
  category: "성능",
  title: "회원가입 응답이 4.7초 걸림",
  problem: "본인 인증 메일을 다 보낼 때까지 회원가입 응답을 기다려야 했습니다.",
  steps: [
    {
      label: "원인",
      body: "메일 내용을 줄여도 여전히 느렸습니다. SMTP 서버와 통신하는 시간이 요청 안에 들어 있었습니다.",
    },
    {
      label: "해결",
      body: "메일 발송을 Celery 작업으로 옮겼습니다. 로컬에서 잰 응답 시간이 4.70초에서 0.69초로 줄었습니다.",
    },
  ],
  remaining: "메일을 보내는 데는 여전히 3초 남짓 걸립니다. 사용자가 기다리지 않게 됐을 뿐 발송이 빨라진 것은 아닙니다.",
}
