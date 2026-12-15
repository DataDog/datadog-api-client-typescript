import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { ClaudeComplianceIntegrationAccountBearerTokenAuthRequest } from "./ClaudeComplianceIntegrationAccountBearerTokenAuthRequest";

/**
 * Authentication for creating the Claude Compliance integration account. Exactly one method is set.
 */
export type ClaudeComplianceIntegrationAccountAuthenticationRequest =
  | ClaudeComplianceIntegrationAccountBearerTokenAuthRequest
  | UnparsedObject;
