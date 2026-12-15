import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Caller-reported source of a feature flag change: `UI` for the Datadog app, `MCP` for a Model Context Protocol (MCP) client, or `TF` for Terraform.
 */
export type FeatureFlagCreationSource =
  | typeof UI
  | typeof MCP
  | typeof TF
  | UnparsedObject;
export const UI = "UI";
export const MCP = "MCP";
export const TF = "TF";
