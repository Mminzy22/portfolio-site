import type { Decision } from "@/types/case-study"
import { ec2AndEcs } from "./ec2-and-ecs"
import { privateServers } from "./private-servers"
import { splitDeploy } from "./split-deploy"

// 이 순서대로 화면에 나옵니다. 넣고 뺄 때는 이 목록만 고치면 됩니다.
export const decisions: Decision[] = [ec2AndEcs, privateServers, splitDeploy]
