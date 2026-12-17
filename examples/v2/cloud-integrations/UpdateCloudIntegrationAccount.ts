/**
 * Update a cloud integration account returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateCloudIntegrationAccount"] = true;
const apiInstance = new v2.CloudIntegrationsApi(configuration);

const params: v2.CloudIntegrationsApiUpdateCloudIntegrationAccountRequest = {
  body: {
    data: {
      attributes: {
        name: "nebius-prod-renamed",
        settings: {
          region: "us-1",
        },
        secrets: {
          access_token: "my-access-token",
        },
      },
      id: "1af25599-a5ca-4885-9aca-f4b7ee3f7e01",
      type: "account",
    },
  },
  integration: "integration",
  accountId: "account_id",
};

apiInstance
  .updateCloudIntegrationAccount(params)
  .then((data: v2.CloudIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
