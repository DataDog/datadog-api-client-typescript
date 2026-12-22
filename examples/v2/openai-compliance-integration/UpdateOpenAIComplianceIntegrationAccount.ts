/**
 * Update an OpenAI Compliance integration account returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations[
  "v2.updateOpenAIComplianceIntegrationAccount"
] = true;
const apiInstance = new v2.OpenAIComplianceIntegrationApi(configuration);

const params: v2.OpenAIComplianceIntegrationApiUpdateOpenAIComplianceIntegrationAccountRequest =
  {
    body: {
      data: {
        attributes: {
          name: "openai-compliance-acme",
          authentication: {
            authType: "bearer_token",
            token: "your-token",
          },
          settings: {
            openaiComplianceWorkspaceId: "11111111-aaaa-bbbb-cccc-dddddddddddd",
          },
          dataflows: {
            openaiComplianceAuditLogs: {
              enabled: true,
            },
            openaiComplianceAuthLogs: {
              enabled: true,
            },
            openaiComplianceAppAuthLogs: {
              enabled: true,
            },
            openaiComplianceCodexSecurityLogs: {
              enabled: true,
            },
            openaiComplianceAppLogs: {
              enabled: true,
            },
            openaiComplianceCodexLogs: {
              enabled: true,
            },
            openaiComplianceConversationMessages: {
              enabled: true,
            },
            openaiComplianceAgentConsole: {
              enabled: true,
            },
          },
        },
        id: "6d4a9e13-2b7c-4f85-a1e9-3c0b8d5f7a26",
        type: "integration-account",
      },
    },
    accountId: "account_id",
  };

apiInstance
  .updateOpenAIComplianceIntegrationAccount(params)
  .then((data: v2.OpenAIComplianceIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
