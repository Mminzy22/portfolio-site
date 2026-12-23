import type { TroubleshootingCase } from "@/types/case-study"
import { apiDocs404 } from "./api-docs-404"
import { hookSetup } from "./hook-setup"
import { missingWrapper } from "./missing-wrapper"
import { releaseCheckout } from "./release-checkout"

// featured는 펼쳐서, more는 제목만 보입니다. 넣고 빼거나 자리를 옮길 때는 이 목록만 고치면 됩니다.
export const featured: TroubleshootingCase[] = [missingWrapper, hookSetup]
export const more: TroubleshootingCase[] = [releaseCheckout, apiDocs404]
