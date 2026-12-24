import type { TroubleshootingCase } from "@/types/case-study"
import { asyncDb } from "./async-db"
import { celeryBroker } from "./celery-broker"
import { celeryShutdown } from "./celery-shutdown"
import { chatMemory } from "./chat-memory"
import { daphneExit } from "./daphne-exit"
import { emailDelay } from "./email-delay"
import { expiredPolicies } from "./expired-policies"
import { inputClassification } from "./input-classification"
import { moduleImport } from "./module-import"
import { openaiRateLimit } from "./openai-rate-limit"
import { pdfExtraction } from "./pdf-extraction"
import { profileRedirect } from "./profile-redirect"
import { similarityOrder } from "./similarity-order"
import { toolNotUsed } from "./tool-not-used"
import { work24Api } from "./work24-api"

// featured는 펼쳐서, more는 제목만 보입니다. 넣고 빼거나 자리를 옮길 때는 이 목록만 고치면 됩니다.
export const featured: TroubleshootingCase[] = [similarityOrder, chatMemory, emailDelay, daphneExit]
export const more: TroubleshootingCase[] = [
  moduleImport,
  profileRedirect,
  celeryBroker,
  asyncDb,
  work24Api,
  pdfExtraction,
  openaiRateLimit,
  toolNotUsed,
  expiredPolicies,
  inputClassification,
  celeryShutdown,
]
