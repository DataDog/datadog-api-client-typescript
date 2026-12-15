import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Type of application to search errors from: `BROWSER`, `MOBILE`, `BACKEND`, `AGENT` for Agent Observability,
 * or `ALL`. Unlike `track`, `persona` also matches errors sent directly to Error Tracking.
 * Specify `track` or `persona`. If you specify both, the search uses `track`.
 */
export type IssuesSearchRequestDataAttributesPersona =
  | typeof ALL
  | typeof BROWSER
  | typeof MOBILE
  | typeof BACKEND
  | typeof AGENT
  | UnparsedObject;
export const ALL = "ALL";
export const BROWSER = "BROWSER";
export const MOBILE = "MOBILE";
export const BACKEND = "BACKEND";
export const AGENT = "AGENT";
