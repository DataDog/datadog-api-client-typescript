import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Team resource type.
 */
export type TeamHierarchyMemberTeamType = typeof TEAMS | UnparsedObject;
export const TEAMS = "teams";
