/**
 * Get periodic cluster autoscaling recommendations returns "The latest recommendations, or an empty data array for a
 * cluster that is not visible." response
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
    clusterName: "cascl-sdk-missing-exampleorchestration",
  };

apiInstance
  .getClusterAutoscalingPeriodicRecommendations(params)
  .then((data: v2.ClusterAutoscalingRecommendationsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
