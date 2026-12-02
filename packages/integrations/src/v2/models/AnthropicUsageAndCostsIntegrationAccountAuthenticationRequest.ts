import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthRequest } from "./AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthRequest";

/**
 * Authentication for creating the Anthropic Usage and Costs integration account. Exactly one method is set.
 */
export type AnthropicUsageAndCostsIntegrationAccountAuthenticationRequest =
  | AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthRequest
  | UnparsedObject;
