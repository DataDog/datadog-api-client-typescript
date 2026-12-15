import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * JSON:API resource type.
 */
export type RUMRecoveryCountResponseDataType =
  | typeof RUM_RECOVERY_COUNT
  | UnparsedObject;
export const RUM_RECOVERY_COUNT = "rum_recovery_count";
