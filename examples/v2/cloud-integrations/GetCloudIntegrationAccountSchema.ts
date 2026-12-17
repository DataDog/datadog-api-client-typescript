/**
 * Get a cloud integration account schema returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getCloudIntegrationAccountSchema"] = true;
const apiInstance = new v2.CloudIntegrationsApi(configuration);

const params: v2.CloudIntegrationsApiGetCloudIntegrationAccountSchemaRequest = {
  integration: "integration",
};

apiInstance
  .getCloudIntegrationAccountSchema(params)
  .then((data: v2.CloudIntegrationSchemaResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
