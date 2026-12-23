import type { Decision } from "@/types/case-study"
import { offlineEvaluation } from "./offline-evaluation"
import { roundRobin } from "./round-robin"
import { rulesFirst } from "./rules-first"
import { structureChunking } from "./structure-chunking"

// 이 순서대로 화면에 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const decisions: Decision[] = [rulesFirst, structureChunking, roundRobin, offlineEvaluation]
