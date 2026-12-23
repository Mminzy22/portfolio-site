import type { TroubleshootingCase } from "@/types/case-study"
import { articleEmphasis } from "./article-emphasis"
import { concurrentIngest } from "./concurrent-ingest"
import { idleConnection } from "./idle-connection"
import { longTableHeader } from "./long-table-header"
import { memoryGrowth } from "./memory-growth"
import { mergedTables } from "./merged-tables"
import { queueTimeout } from "./queue-timeout"
import { staleApproval } from "./stale-approval"
import { stuckDeletion } from "./stuck-deletion"
import { tocHierarchy } from "./toc-hierarchy"
import { truncatedAnswers } from "./truncated-answers"
import { unicodeMismatch } from "./unicode-mismatch"
import { zeroMetrics } from "./zero-metrics"

// featured는 펼쳐서, more는 제목만 보입니다. 넣고 빼거나 자리를 옮길 때는 이 목록만 고치면 됩니다.
export const featured: TroubleshootingCase[] = [articleEmphasis, tocHierarchy, zeroMetrics, queueTimeout]
export const more: TroubleshootingCase[] = [mergedTables, longTableHeader, concurrentIngest, truncatedAnswers, unicodeMismatch, stuckDeletion, staleApproval, memoryGrowth, idleConnection]
