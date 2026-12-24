export interface CollaborationStep {
  when: string
  title: string
  text: string
  link?: { href: string; label: string } // 공개할 수 있는 자료가 있을 때만
}

export const collaborationSteps: CollaborationStep[] = [
  {
    when: "만들기 전에",
    title: "설계와 결정 기록",
    text: "목표와 하지 않을 것을 먼저 정합니다. 비교한 방법과 고른 이유를 남기고, 기준이 바뀌면 바뀐 내용도 적습니다.",
  },
  {
    when: "만드는 동안",
    title: "코드와 배포 규칙",
    text:
      "Kickytime에서는 main에 바로 푸시하지 않고 리뷰를 거쳐 병합했습니다. 커밋 하나에는 변경 하나만 담고, " +
      "커밋 전에는 Husky, Prettier, ESLint, Spotless, Checkstyle이 자동으로 검사하게 했습니다.",
    link: { href: "https://github.com/next-engineer/next-kickytime-server/wiki", label: "Kickytime 위키" },
  },
  {
    when: "만든 뒤에",
    title: "이어받을 수 있는 문서",
    text: "실행 방법과 운영 절차를 문서로 정리하고, 알려진 한계와 다음 할 일을 남깁니다.",
  },
]
