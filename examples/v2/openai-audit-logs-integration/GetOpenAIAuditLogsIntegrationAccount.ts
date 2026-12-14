/**
 * Get an OpenAI Audit Logs integration account returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getOpenAIAuditLogsIntegrationAccount"] =
  true;
const apiInstance = new v2.OpenAIAuditLogsIntegrationApi(configuration);

const params: v2.OpenAIAuditLogsIntegrationApiGetOpenAIAuditLogsIntegrationAccountRequest =
  {
    accountId: "account_id",
  };

apiInstance
  .getOpenAIAuditLogsIntegrationAccount(params)
  .then((data: v2.OpenAIAuditLogsIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
