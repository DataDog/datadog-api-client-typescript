/**
 * Update a Server filtering rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateServerFilteringRule"] = true;
const apiInstance = new v2.MetricsFilteringApi(configuration);

const params: v2.MetricsFilteringApiUpdateServerFilteringRuleRequest = {
  body: {
    data: {
      type: "metric_server_filtering_rules",
      id: "550e8400-e29b-41d4-a716-446655440000",
      attributes: {
        name: "my-rule",
        entriesToAdd: [
          {
            type: "metric_server_filtering_prefixes",
            value: "myapp.",
          },
        ],
        entriesToRemove: [
          {
            type: "metric_server_filtering_prefixes",
            value: "myapp.",
          },
        ],
      },
    },
  },
  id: "id",
};

apiInstance
  .updateServerFilteringRule(params)
  .then((data: v2.MetricServerFilteringRuleMutationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
