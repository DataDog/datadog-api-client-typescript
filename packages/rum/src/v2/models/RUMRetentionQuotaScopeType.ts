import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of scope the retention quota configuration applies to.
 * `application` is the only supported scope type.
 */
export type RUMRetentionQuotaScopeType = typeof APPLICATION | UnparsedObject;
export const APPLICATION = "application";
