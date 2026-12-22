/**
 * Confirm deletion of an AI Gateway provider returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.confirmAIGatewayProviderDeletion"] = true;
const apiInstance = new v2.AIGatewayApi(configuration);

const params: v2.AIGatewayApiConfirmAIGatewayProviderDeletionRequest = {
  id: 9223372036854775807,
  version: "version",
};

apiInstance
  .confirmAIGatewayProviderDeletion(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
