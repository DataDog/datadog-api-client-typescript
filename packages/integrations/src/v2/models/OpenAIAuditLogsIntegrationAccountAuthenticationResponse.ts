import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { OpenAIAuditLogsIntegrationAccountBearerTokenAuthResponse } from "./OpenAIAuditLogsIntegrationAccountBearerTokenAuthResponse";

/**
 * Authentication configured on the OpenAI Audit Logs integration account.
 */
export type OpenAIAuditLogsIntegrationAccountAuthenticationResponse =
  | OpenAIAuditLogsIntegrationAccountBearerTokenAuthResponse
  | UnparsedObject;
