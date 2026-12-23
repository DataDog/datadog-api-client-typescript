/**
 * Update a tag aggregation rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateTagAggregationRule"] = true;
const apiInstance = new v2.MetricsApi(configuration);

const params: v2.MetricsApiUpdateTagAggregationRuleRequest = {
  body: {
    data: {
      type: "metric_tag_aggregation_rules",
      id: "abc",
      attributes: {
        ruleName: "my-rule",
        metricsToAdd: ["my.metric"],
        metricsToRemove: ["my.other.metric"],
      },
    },
  },
  id: "id",
};

apiInstance
  .updateTagAggregationRule(params)
  .then((data: v2.MetricTagAggregationRuleMutationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
