import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Specifies the type of escalation target: `users`, `schedules`, `teams`, or `agent`. The `agent` target is in preview and is subject to change. Contact [Datadog Support](https://docs.datadoghq.com/help/) for access. An agent must be the only target in the first step and must be followed by a human escalation step.
 */
export type EscalationPolicyStepTargetType =
  | typeof USERS
  | typeof SCHEDULES
  | typeof TEAMS
  | typeof AGENT
  | UnparsedObject;
export const USERS = "users";
export const SCHEDULES = "schedules";
export const TEAMS = "teams";
export const AGENT = "agent";
