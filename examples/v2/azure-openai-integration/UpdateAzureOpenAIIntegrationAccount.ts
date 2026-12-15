/**
 * Update an Azure OpenAI integration account returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateAzureOpenAIIntegrationAccount"] =
  true;
const apiInstance = new v2.AzureOpenAIIntegrationApi(configuration);

const params: v2.AzureOpenAIIntegrationApiUpdateAzureOpenAIIntegrationAccountRequest =
  {
    body: {
      data: {
        attributes: {
          name: "azure-openai-acme",
          authentication: {
            authType: "bearer_token",
            token: "your-token",
          },
          settings: {
            resourceId: "my-openai-resource",
            deploymentId: "gpt-4o-evaluations",
            modelVersion: "2024-08-01-preview",
          },
        },
        id: "9e2b5d71-3c8a-4f16-b7d4-0a6e1c9f2d58",
        type: "integration-account",
      },
    },
    accountId: "account_id",
  };

apiInstance
  .updateAzureOpenAIIntegrationAccount(params)
  .then((data: v2.AzureOpenAIIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
