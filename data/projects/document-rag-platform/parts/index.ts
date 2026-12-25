import type { Part } from "@/types/case-study"
import { answering } from "./answering"
import { chunker } from "./chunker"
import { evaluation } from "./evaluation"
import { loading } from "./loading"
import { parsing } from "./parsing"

// 이 순서대로 탭이 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const parts: Part[] = [parsing, chunker, loading, answering, evaluation]
