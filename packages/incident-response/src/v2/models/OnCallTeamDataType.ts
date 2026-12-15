import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * On-Call team resource type.
 */
export type OnCallTeamDataType = typeof TEAMS | UnparsedObject;
export const TEAMS = "teams";
