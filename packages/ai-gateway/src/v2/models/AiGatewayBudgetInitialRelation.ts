import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * View or Edit access granted to restriction policy principals.
 */
export type AiGatewayBudgetInitialRelation =
  | typeof VIEWER
  | typeof EDITOR
  | UnparsedObject;
export const VIEWER = "viewer";
export const EDITOR = "editor";
