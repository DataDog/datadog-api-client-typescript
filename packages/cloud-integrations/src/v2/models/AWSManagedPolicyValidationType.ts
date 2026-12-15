import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * AWS managed policy validation resource type.
 */
export type AWSManagedPolicyValidationType =
  | typeof MANAGED_POLICY_VALIDATION
  | UnparsedObject;
export const MANAGED_POLICY_VALIDATION = "managed_policy_validation";
