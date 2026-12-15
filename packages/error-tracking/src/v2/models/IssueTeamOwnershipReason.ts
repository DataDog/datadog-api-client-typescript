import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the team owns the issue: `manual` when a user added it, `codeowners` from the repository's CODEOWNERS file,
 * or `attribute` from the `team` attribute of the issue's errors.
 */
export type IssueTeamOwnershipReason =
  | typeof MANUAL
  | typeof CODEOWNERS
  | typeof ATTRIBUTE
  | UnparsedObject;
export const MANUAL = "manual";
export const CODEOWNERS = "codeowners";
export const ATTRIBUTE = "attribute";
