import type { Decision } from "@/types/case-study"
import { approval } from "./approval"
import { llmAndCode } from "./llm-and-code"
import { modelLimits } from "./model-limits"
import { tracing } from "./tracing"

// 이 순서대로 화면에 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const decisions: Decision[] = [approval, llmAndCode, modelLimits, tracing]
