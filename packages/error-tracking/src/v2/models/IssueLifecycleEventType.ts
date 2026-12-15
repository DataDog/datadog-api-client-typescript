import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Type of the life cycle event.
 */
export type IssueLifecycleEventType =
  | typeof ERROR_TRACKING_ISSUE_STATE_CHANGE
  | UnparsedObject;
export const ERROR_TRACKING_ISSUE_STATE_CHANGE =
  "error_tracking_issue_state_change";
