/**
 * Create a tag aggregation rule returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createTagAggregationRule"] = true;
const apiInstance = new v2.MetricsApi(configuration);

const params: v2.MetricsApiCreateTagAggregationRuleRequest = {
  body: {
    data: {
      type: "metric_tag_aggregation_rules",
      attributes: {
        ruleName: "my-rule",
        metricNames: ["my.metric"],
      },
    },
  },
};

apiInstance
  .createTagAggregationRule(params)
  .then((data: v2.MetricTagAggregationRuleMutationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
