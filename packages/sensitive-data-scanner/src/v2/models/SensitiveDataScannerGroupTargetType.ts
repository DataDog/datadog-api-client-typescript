import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Type of target whose scanning groups are served by the target-scoped group routes. `llm_observability` is Agent Observability, `ai_guard` is AI Guard, `code` is Code Security secret scanning.
 */
export type SensitiveDataScannerGroupTargetType =
  | typeof LLM_OBSERVABILITY
  | typeof AI_GUARD
  | typeof CODE
  | UnparsedObject;
export const LLM_OBSERVABILITY = "llm_observability";
export const AI_GUARD = "ai_guard";
export const CODE = "code";
