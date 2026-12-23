/**
 * List tag aggregation rules returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listTagAggregationRules"] = true;
const apiInstance = new v2.MetricsApi(configuration);

apiInstance
  .listTagAggregationRules()
  .then((data: v2.MetricTagAggregationRuleListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
