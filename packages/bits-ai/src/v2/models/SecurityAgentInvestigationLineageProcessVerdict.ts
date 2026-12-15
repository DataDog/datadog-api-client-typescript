import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Verdict on the process. Absent when the process has none.
 */
export type SecurityAgentInvestigationLineageProcessVerdict =
  | typeof BENIGN
  | typeof SUSPICIOUS
  | typeof UNINVESTIGATED
  | UnparsedObject;
export const BENIGN = "benign";
export const SUSPICIOUS = "suspicious";
export const UNINVESTIGATED = "uninvestigated";
