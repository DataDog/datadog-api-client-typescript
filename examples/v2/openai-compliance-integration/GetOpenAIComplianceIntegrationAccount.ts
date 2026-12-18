/**
 * Get an OpenAI Compliance integration account returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getOpenAIComplianceIntegrationAccount"] =
  true;
const apiInstance = new v2.OpenAIComplianceIntegrationApi(configuration);

const params: v2.OpenAIComplianceIntegrationApiGetOpenAIComplianceIntegrationAccountRequest =
  {
    accountId: "account_id",
  };

apiInstance
  .getOpenAIComplianceIntegrationAccount(params)
  .then((data: v2.OpenAIComplianceIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
