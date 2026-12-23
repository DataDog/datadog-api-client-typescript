/**
 * Update an Agent filtering rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateAgentFilteringRule"] = true;
const apiInstance = new v2.MetricsFilteringApi(configuration);

const params: v2.MetricsFilteringApiUpdateAgentFilteringRuleRequest = {
  body: {
    data: {
      type: "metric_agent_filtering_rules",
      id: "abc",
      attributes: {
        name: "my-rule",
        entriesToAdd: [
          {
            type: "metric_agent_filtering_prefixes",
            value: "myapp.",
          },
        ],
        entriesToRemove: [
          {
            type: "metric_agent_filtering_prefixes",
            value: "myapp.",
          },
        ],
      },
    },
  },
  id: "id",
};

apiInstance
  .updateAgentFilteringRule(params)
  .then((data: v2.MetricAgentFilteringRuleMutationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
