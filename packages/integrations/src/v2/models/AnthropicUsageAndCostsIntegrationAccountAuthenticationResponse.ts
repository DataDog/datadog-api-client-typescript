import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthResponse } from "./AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthResponse";

/**
 * Authentication configured on the Anthropic Usage and Costs integration account.
 */
export type AnthropicUsageAndCostsIntegrationAccountAuthenticationResponse =
  | AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthResponse
  | UnparsedObject;
