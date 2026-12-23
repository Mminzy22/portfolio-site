import type { Change } from "@/types/case-study"
import { action } from "./action"
import { diagnosis } from "./diagnosis"
import { logSearch } from "./log-search"
import { workflow } from "./workflow"

// 이 순서대로 화면에 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const changes: Change[] = [workflow, diagnosis, logSearch, action]
