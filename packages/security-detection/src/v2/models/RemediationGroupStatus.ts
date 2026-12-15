import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Status of the remediation group: `triage` when the group has no case, or `open`, `in_progress`, or `closed`,
 * following the status of its case.
 */
export type RemediationGroupStatus =
  | typeof TRIAGE
  | typeof OPEN
  | typeof IN_PROGRESS
  | typeof CLOSED
  | UnparsedObject;
export const TRIAGE = "triage";
export const OPEN = "open";
export const IN_PROGRESS = "in_progress";
export const CLOSED = "closed";
