import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { OpenAIAuditLogsIntegrationAccountBearerTokenAuthUpdate } from "./OpenAIAuditLogsIntegrationAccountBearerTokenAuthUpdate";

/**
 * Authentication for updating the OpenAI Audit Logs integration account. Exactly one method is set.
 */
export type OpenAIAuditLogsIntegrationAccountAuthenticationUpdate =
  | OpenAIAuditLogsIntegrationAccountBearerTokenAuthUpdate
  | UnparsedObject;
