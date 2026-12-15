import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { AgentTarget } from "./AgentTarget";
import { ConfiguredScheduleTarget } from "./ConfiguredScheduleTarget";
import { ScheduleTarget } from "./ScheduleTarget";
import { TeamTarget } from "./TeamTarget";
import { UserTarget } from "./UserTarget";

/**
 * Represents an escalation target, which can be a team, user, schedule, configured schedule target, or agent target. Agent targets are in preview and are subject to change. Contact [Datadog Support](https://docs.datadoghq.com/help/) for access.
 */
export type EscalationTarget =
  | TeamTarget
  | UserTarget
  | ScheduleTarget
  | ConfiguredScheduleTarget
  | AgentTarget
  | UnparsedObject;
