import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Resource type for a Custom OIDC intake mapping.
 */
export type OIDCCloudAuthIntakeMappingType =
  | typeof CUSTOM_OIDC_INTAKE_MAPPING
  | UnparsedObject;
export const CUSTOM_OIDC_INTAKE_MAPPING = "custom_oidc_intake_mapping";
