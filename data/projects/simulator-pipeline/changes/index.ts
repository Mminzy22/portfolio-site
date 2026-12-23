import type { Change } from "@/types/case-study"
import { liveIngest } from "./live-ingest"
import { storage } from "./storage"
import { validation } from "./validation"

// 이 순서대로 화면에 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const changes: Change[] = [storage, validation, liveIngest]
