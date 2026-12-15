import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { GitHubCostsIntegrationAccountBearerTokenAuthRequest } from "./GitHubCostsIntegrationAccountBearerTokenAuthRequest";

/**
 * Authentication for creating the GitHub Costs integration account. Exactly one method is set.
 */
export type GitHubCostsIntegrationAccountAuthenticationRequest =
  | GitHubCostsIntegrationAccountBearerTokenAuthRequest
  | UnparsedObject;
