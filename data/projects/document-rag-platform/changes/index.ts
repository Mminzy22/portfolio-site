import type { Change } from "@/types/case-study"
import { chunking } from "./chunking"
import { evaluation } from "./evaluation"
import { figures } from "./figures"
import { parsing } from "./parsing"

// 이 순서대로 화면에 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const changes: Change[] = [parsing, figures, chunking, evaluation]
