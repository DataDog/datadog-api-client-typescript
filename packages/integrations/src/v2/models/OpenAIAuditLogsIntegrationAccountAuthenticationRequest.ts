import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { OpenAIAuditLogsIntegrationAccountBearerTokenAuthRequest } from "./OpenAIAuditLogsIntegrationAccountBearerTokenAuthRequest";

/**
 * Authentication for creating the OpenAI Audit Logs integration account. Exactly one method is set.
 */
export type OpenAIAuditLogsIntegrationAccountAuthenticationRequest =
  | OpenAIAuditLogsIntegrationAccountBearerTokenAuthRequest
  | UnparsedObject;
