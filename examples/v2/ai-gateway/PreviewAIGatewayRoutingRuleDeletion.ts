/**
 * Preview deletion of an AI Gateway routing rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.previewAIGatewayRoutingRuleDeletion"] =
  true;
const apiInstance = new v2.AIGatewayApi(configuration);

const params: v2.AIGatewayApiPreviewAIGatewayRoutingRuleDeletionRequest = {
  slug: "slug",
};

apiInstance
  .previewAIGatewayRoutingRuleDeletion(params)
  .then((data: v2.AiGatewayDeletionReviewResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
