import type { Decision } from "@/types/case-study"

export const splitDeploy: Decision = {
  title: "빌드와 배포 분리",
  choice: "이미지 빌드가 끝나면 ECS와 EC2 배포를 따로 시작합니다.",
  notes: [
    {
      label: "이유",
      body: "같은 이미지를 두 곳에 쓰므로 빌드는 한 번이면 되고, 한쪽 배포가 실패해도 다른 쪽을 막지 않습니다.",
    },
    {
      label: "배포가 끝나는 때",
      body: "ECS는 서비스가 안정될 때까지 기다린 뒤 배포를 끝냅니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "kickytime/split-deploy",
  },
}
