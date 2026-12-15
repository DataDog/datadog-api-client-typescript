import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Whether assignment requests for this environment require subject authorization. Allowed values are `disabled` and `enabled`. Enabling requires a provider ID formatted as a nonzero UUID. If omitted on create, defaults to `disabled`. If omitted on update, the stored state is preserved. `null` is not accepted. This setting applies only to the current Datadog site and is not copied to other sites. Before you enable it, configure an eligible Custom OIDC provider in the same organization and site, and verify that the provider's keys are published. Assignment requests fail when the required verification configuration is unavailable.
 */
export type EnvironmentSubjectAuthorizationState =
  | typeof DISABLED
  | typeof ENABLED
  | UnparsedObject;
export const DISABLED = "disabled";
export const ENABLED = "enabled";
