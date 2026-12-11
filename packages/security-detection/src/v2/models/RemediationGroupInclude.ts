import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Related resource to add to `included`.
 */
export type RemediationGroupInclude = typeof CASE | UnparsedObject;
export const CASE = "case";
