import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Type of the object.
 */
export type IssueStateChangeType =
  | typeof ERROR_TRACKING_ISSUE_STATE_CHANGE
  | UnparsedObject;
export const ERROR_TRACKING_ISSUE_STATE_CHANGE =
  "error_tracking_issue_state_change";
