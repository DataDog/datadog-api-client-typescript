/**
 * Get periodic cluster autoscaling recommendations decodes a populated response filtered by cluster ID
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations[
  "v2.getClusterAutoscalingPeriodicRecommendations"
] = true;
const apiInstance = new v2.OrchestrationApi(configuration);

const params: v2.OrchestrationApiGetClusterAutoscalingPeriodicRecommendationsRequest =
  {
    clusterName: "sdk-test-cluster",
    filterClusterId: "6f1e3b63-10cc-4ca6-9d64-cf73f65ed54f",
  };

apiInstance
  .getClusterAutoscalingPeriodicRecommendations(params)
  .then((data: v2.ClusterAutoscalingRecommendationsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
