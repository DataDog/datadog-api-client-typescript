/**
 * Get a cloud integration account returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getCloudIntegrationAccount"] = true;
const apiInstance = new v2.CloudIntegrationsApi(configuration);

const params: v2.CloudIntegrationsApiGetCloudIntegrationAccountRequest = {
  integration: "integration",
  accountId: "account_id",
};

apiInstance
  .getCloudIntegrationAccount(params)
  .then((data: v2.CloudIntegrationAccountResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
