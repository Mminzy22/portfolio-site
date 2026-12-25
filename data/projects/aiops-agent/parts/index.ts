import type { Part } from "@/types/case-study"
import { action } from "./action"
import { lookup } from "./lookup"
import { question } from "./question"

// 이 순서대로 탭이 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const parts: Part[] = [question, lookup, action]
