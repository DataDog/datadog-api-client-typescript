/**
 * Create a cloud integration account returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createCloudIntegrationAccount"] = true;
const apiInstance = new v2.CloudIntegrationsApi(configuration);

const params: v2.CloudIntegrationsApiCreateCloudIntegrationAccountRequest = {
  body: {
    data: {
      attributes: {
        name: "nebius-prod",
        settings: {
          region: "us-1",
        },
        secrets: {
          access_token: "my-access-token",
        },
      },
      type: "account",
    },
  },
  integration: "integration",
};

apiInstance
  .createCloudIntegrationAccount(params)
  .then((data: v2.CloudIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
