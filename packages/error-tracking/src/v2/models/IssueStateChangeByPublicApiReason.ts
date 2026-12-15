import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByPublicApiReason =
  | typeof PUBLIC_API
  | UnparsedObject;
export const PUBLIC_API = "PUBLIC_API";
