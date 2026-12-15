import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Result of the `track_existing` recount. Present on update responses only when the request sets
 * `track_existing` to `true`. A failed recount leaves the other changes, including a scope change, saved.
 * Retry it with another update.
 */
export type AiGatewayBudgetTrackExistingStatus =
  | typeof SUCCEEDED
  | typeof FAILED
  | UnparsedObject;
export const SUCCEEDED = "succeeded";
export const FAILED = "failed";
