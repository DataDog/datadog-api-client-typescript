/**
 * Get an Agent filtering rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getAgentFilteringRule"] = true;
const apiInstance = new v2.MetricsFilteringApi(configuration);

const params: v2.MetricsFilteringApiGetAgentFilteringRuleRequest = {
  id: "id",
};

apiInstance
  .getAgentFilteringRule(params)
  .then((data: v2.MetricAgentFilteringRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
