import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Reported source of the change: `UI` for the Datadog app, `MCP` for a Model Context Protocol (MCP) client, or `TF` for Terraform. Null when no source was recorded.
 */
export type FeatureFlagChangeEventCreationSource =
  | typeof UI
  | typeof MCP
  | typeof TF
  | UnparsedObject;
export const UI = "UI";
export const MCP = "MCP";
export const TF = "TF";
