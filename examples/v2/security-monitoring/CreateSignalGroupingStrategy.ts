/**
 * Create a user-defined signal grouping strategy returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createSignalGroupingStrategy"] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

const params: v2.SecurityMonitoringApiCreateSignalGroupingStrategyRequest = {
  body: {
    data: {
      attributes: {
        description: "Groups security signals about the same user.",
        name: "Example-Security-Monitoring",
        spec: {
          condition: "user",
          keyParts: [
            {
              name: "user",
              sourceAttributes: ["@usr.id"],
            },
          ],
          related: {
            lookback: 86400,
            query: "*",
          },
          triggering: {
            query: "@workflow.rule.type:log_detection",
          },
        },
        strategyType: "user_defined",
      },
      type: "signal_grouping_strategies",
    },
  },
};

apiInstance
  .createSignalGroupingStrategy(params)
  .then((data: v2.SignalGroupingStrategyResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
