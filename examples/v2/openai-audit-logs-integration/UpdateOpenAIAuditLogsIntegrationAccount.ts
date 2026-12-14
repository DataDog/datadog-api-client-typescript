/**
 * Update an OpenAI Audit Logs integration account returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateOpenAIAuditLogsIntegrationAccount"] =
  true;
const apiInstance = new v2.OpenAIAuditLogsIntegrationApi(configuration);

const params: v2.OpenAIAuditLogsIntegrationApiUpdateOpenAIAuditLogsIntegrationAccountRequest =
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
        id: "4c7e9a21-6f3d-4b8e-a5c2-9d1e7f0b3a64",
        type: "integration-account",
      },
    },
    accountId: "account_id",
  };

apiInstance
  .updateOpenAIAuditLogsIntegrationAccount(params)
  .then((data: v2.OpenAIAuditLogsIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
