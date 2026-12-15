/**
 * Create an Azure OpenAI integration account returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createAzureOpenAIIntegrationAccount"] =
  true;
const apiInstance = new v2.AzureOpenAIIntegrationApi(configuration);

const params: v2.AzureOpenAIIntegrationApiCreateAzureOpenAIIntegrationAccountRequest =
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
        type: "integration-account",
      },
    },
  };

apiInstance
  .createAzureOpenAIIntegrationAccount(params)
  .then((data: v2.AzureOpenAIIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
