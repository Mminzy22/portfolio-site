import type { Decision } from "@/types/case-study"

export const ec2AndEcs: Decision = {
  title: "EC2와 ECS를 함께 운영",
  choice: "ALB가 매칭 API는 EC2로, 나머지는 ECS Fargate로 보냅니다.",
  notes: [
    {
      label: "이유",
      body: "처음에는 하나만 쓰려 했지만, 교육 과정 프로젝트라 두 방식을 모두 운영해 보려고 함께 썼습니다.",
    },
    {
      label: "돌아보기",
      body: "이 규모의 서비스를 다시 만든다면 ECS 하나로 운영하겠습니다. 배포 방식과 서버 관리가 하나로 줄기 때문입니다.",
    },
  ],
  visual: {
    type: "split",
    columns: [
      {
        title: "EC2로 배포하면",
        items: [
          "기존 컨테이너를 지우고 새로 실행",
          "교체하는 동안 그 서버가 빔",
        ],
      },
      {
        title: "ECS로 배포하면",
        items: [
          "롤링 배포로 차례로 교체",
          "안정될 때까지 기다림",
        ],
        emphasis: true,
      },
    ],
  },
}
