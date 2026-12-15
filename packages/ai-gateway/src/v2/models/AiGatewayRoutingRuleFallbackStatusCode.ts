import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Provider HTTP status that the routing rule falls back on, in addition to the statuses the gateway already
 * retries. Only statuses the gateway otherwise returns to the caller can be listed.
 */
export type AiGatewayRoutingRuleFallbackStatusCode =
  | typeof BAD_REQUEST
  | typeof NOT_FOUND
  | typeof CONFLICT
  | typeof PAYLOAD_TOO_LARGE
  | typeof UNPROCESSABLE_ENTITY
  | UnparsedObject;
export const BAD_REQUEST = 400;
export const NOT_FOUND = 404;
export const CONFLICT = 409;
export const PAYLOAD_TOO_LARGE = 413;
export const UNPROCESSABLE_ENTITY = 422;
