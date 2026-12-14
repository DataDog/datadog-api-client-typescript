/**
 * Create an OpenAI Audit Logs integration account returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createOpenAIAuditLogsIntegrationAccount"] =
  true;
const apiInstance = new v2.OpenAIAuditLogsIntegrationApi(configuration);

const params: v2.OpenAIAuditLogsIntegrationApiCreateOpenAIAuditLogsIntegrationAccountRequest =
  {
    body: {
      data: {
        attributes: {
          name: "openai-audit-logs-acme",
          authentication: {
            authType: "bearer_token",
            token: "your-token",
          },
          dataflows: {
            openaiAuditLogs: {
              enabled: true,
            },
          },
        },
        type: "integration-account",
      },
    },
  };

apiInstance
  .createOpenAIAuditLogsIntegrationAccount(params)
  .then((data: v2.OpenAIAuditLogsIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
