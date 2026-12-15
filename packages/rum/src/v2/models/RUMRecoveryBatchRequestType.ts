import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Query-based batch recovery.
 */
export type RUMRecoveryBatchRequestType = typeof BATCH | UnparsedObject;
export const BATCH = "batch";
