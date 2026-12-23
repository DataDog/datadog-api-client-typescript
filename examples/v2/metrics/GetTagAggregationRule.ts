/**
 * Get a tag aggregation rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getTagAggregationRule"] = true;
const apiInstance = new v2.MetricsApi(configuration);

const params: v2.MetricsApiGetTagAggregationRuleRequest = {
  id: "id",
};

apiInstance
  .getTagAggregationRule(params)
  .then((data: v2.MetricTagAggregationRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
