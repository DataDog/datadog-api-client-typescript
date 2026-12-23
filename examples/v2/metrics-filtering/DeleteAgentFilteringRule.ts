/**
 * Delete an Agent filtering rule returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteAgentFilteringRule"] = true;
const apiInstance = new v2.MetricsFilteringApi(configuration);

const params: v2.MetricsFilteringApiDeleteAgentFilteringRuleRequest = {
  id: "id",
};

apiInstance
  .deleteAgentFilteringRule(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
