/**
 * Create a Server filtering rule returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createServerFilteringRule"] = true;
const apiInstance = new v2.MetricsFilteringApi(configuration);

const params: v2.MetricsFilteringApiCreateServerFilteringRuleRequest = {
  body: {
    data: {
      type: "metric_server_filtering_rules",
      attributes: {
        name: "my-rule",
        entries: [
          {
            type: "metric_server_filtering_prefixes",
            value: "myapp.",
          },
        ],
      },
    },
  },
};

apiInstance
  .createServerFilteringRule(params)
  .then((data: v2.MetricServerFilteringRuleMutationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
