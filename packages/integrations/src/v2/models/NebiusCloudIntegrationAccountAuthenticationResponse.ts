import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { NebiusCloudIntegrationAccountServiceAccountAuthResponse } from "./NebiusCloudIntegrationAccountServiceAccountAuthResponse";

/**
 * Authentication configured on the Nebius Cloud integration account.
 */
export type NebiusCloudIntegrationAccountAuthenticationResponse =
  | NebiusCloudIntegrationAccountServiceAccountAuthResponse
  | UnparsedObject;
