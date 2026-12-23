import { FileText, NotebookPen, ShieldCheck } from "lucide-react"
import type { LucideIcon } from "lucide-react"

// 카드 본문은 블록 단위로 구성합니다
export type CollabBlock =
  | { type: "tags"; label: string; items: string[] }
  | { type: "list"; items: string[] }

export interface CollabCardData {
  icon: LucideIcon
  title: string
  subtitle: string
  href?: string // 공개할 수 있는 자료가 있을 때만
  linkLabel?: string
  blocks: CollabBlock[]
}

export const collaborationCards: CollabCardData[] = [
  {
    icon: NotebookPen,
    title: "설계와 결정 기록",
    subtitle: "만들기 전에",
    blocks: [
      {
        type: "list",
        items: ["목표와 하지 않을 것을 먼저 정함", "비교한 방법과 고른 이유를 남김", "바뀐 기준도 함께 기록"],
      },
    ],
  },
  {
    icon: FileText,
    title: "이어받을 수 있는 문서",
    subtitle: "만든 뒤에",
    blocks: [{ type: "list", items: ["실행 방법과 운영 절차를 문서로 정리", "알려진 한계와 다음 할 일을 남김"] }],
  },
  {
    icon: ShieldCheck,
    title: "코드와 배포 규칙",
    subtitle: "만드는 동안",
    href: "https://github.com/next-engineer/next-kickytime-server/wiki",
    linkLabel: "Kickytime 위키",
    blocks: [
      {
        type: "list",
        items: ["main에 바로 푸시하지 않고 리뷰를 거쳐 병합", "커밋 하나에는 변경 하나만"],
      },
      { type: "tags", label: "자동 검사", items: ["Husky", "Prettier", "ESLint", "Spotless", "Checkstyle"] },
    ],
  },
]
