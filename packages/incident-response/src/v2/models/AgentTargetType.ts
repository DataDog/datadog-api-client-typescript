import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Indicates that the resource is an `agent` target. This feature is in preview and is subject to change. Contact [Datadog Support](https://docs.datadoghq.com/help/) for access.
 */
export type AgentTargetType = typeof AGENT | UnparsedObject;
export const AGENT = "agent";
