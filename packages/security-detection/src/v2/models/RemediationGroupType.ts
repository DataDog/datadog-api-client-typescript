import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Remediation groups resource type.
 */
export type RemediationGroupType = typeof REMEDIATION_GROUPS | UnparsedObject;
export const REMEDIATION_GROUPS = "remediation_groups";
