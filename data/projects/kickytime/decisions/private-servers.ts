import type { Decision } from "@/types/case-study"

export const privateServers: Decision = {
  title: "서버를 외부에 열지 않는 운영",
  choice: "앱과 DB는 프라이빗 서브넷에 두고 SSM으로만 접속합니다.",
  notes: [
    {
      label: "이유",
      body: "SSH 포트를 열거나 접속 키를 나눠 갖지 않고도 서버에 들어갈 수 있습니다.",
    },
    {
      label: "AWS 서비스 연결",
      body: "VPC 엔드포인트를 두어 AWS 서비스에는 내부 경로로 연결합니다.",
    },
  ],
  visual: {
    type: "split",
    columns: [
      {
        title: "외부에서 닿는 곳",
        items: [
          "CloudFront",
          "ALB",
        ],
      },
      {
        title: "닿지 않는 곳",
        items: [
          "앱 서버",
          "RDS",
        ],
        emphasis: true,
      },
    ],
  },
}
