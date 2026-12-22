/**
 * Create an OpenAI Compliance integration account returns "Created" response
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
  "v2.createOpenAIComplianceIntegrationAccount"
] = true;
const apiInstance = new v2.OpenAIComplianceIntegrationApi(configuration);

const params: v2.OpenAIComplianceIntegrationApiCreateOpenAIComplianceIntegrationAccountRequest =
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
        type: "integration-account",
      },
    },
  };

apiInstance
  .createOpenAIComplianceIntegrationAccount(params)
  .then((data: v2.OpenAIComplianceIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
