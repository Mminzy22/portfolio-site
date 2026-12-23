import type { TroubleshootingCase } from "@/types/case-study"
import { answerTimeout } from "./answer-timeout"
import { causeOverwrite } from "./cause-overwrite"
import { druidTime } from "./druid-time"
import { growingRules } from "./growing-rules"
import { maskingOrder } from "./masking-order"
import { planMismatch } from "./plan-mismatch"
import { repeatedLookup } from "./repeated-lookup"
import { skippedLookup } from "./skipped-lookup"
import { targetRecheck } from "./target-recheck"
import { traceSplit } from "./trace-split"

// featured는 펼쳐서, more는 제목만 보입니다. 넣고 빼거나 자리를 옮길 때는 이 목록만 고치면 됩니다.
export const featured: TroubleshootingCase[] = [answerTimeout, growingRules, targetRecheck]
export const more: TroubleshootingCase[] = [traceSplit, planMismatch, causeOverwrite, skippedLookup, druidTime, repeatedLookup, maskingOrder]
