import type { Part } from "@/types/case-study"
import { capture } from "./capture"
import { loading } from "./loading"
import { streaming } from "./streaming"

// 이 순서대로 탭이 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const parts: Part[] = [capture, loading, streaming]
