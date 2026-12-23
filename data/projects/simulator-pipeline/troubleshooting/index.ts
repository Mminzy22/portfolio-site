import type { TroubleshootingCase } from "@/types/case-study"
import { brokenRun } from "./broken-run"
import { cronPython } from "./cron-python"
import { csvQuotes } from "./csv-quotes"
import { dropCheck } from "./drop-check"
import { emptyOrError } from "./empty-or-error"
import { numericRange } from "./numeric-range"
import { overDeletion } from "./over-deletion"

// featured는 펼쳐서, more는 제목만 보입니다. 넣고 빼거나 자리를 옮길 때는 이 목록만 고치면 됩니다.
export const featured: TroubleshootingCase[] = [brokenRun, emptyOrError]
export const more: TroubleshootingCase[] = [csvQuotes, numericRange, cronPython, overDeletion, dropCheck]
