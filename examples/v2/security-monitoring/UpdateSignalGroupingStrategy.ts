/**
 * Update a user-defined signal grouping strategy returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSignalGroupingStrategy"] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

// there is a valid "signal_grouping_strategy" in the system
const SIGNAL_GROUPING_STRATEGY_DATA_ATTRIBUTES_VERSION = parseInt(
  process.env.SIGNAL_GROUPING_STRATEGY_DATA_ATTRIBUTES_VERSION as string
);
const SIGNAL_GROUPING_STRATEGY_DATA_ID = process.env
  .SIGNAL_GROUPING_STRATEGY_DATA_ID as string;

const params: v2.SecurityMonitoringApiUpdateSignalGroupingStrategyRequest = {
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
        version: SIGNAL_GROUPING_STRATEGY_DATA_ATTRIBUTES_VERSION,
      },
      id: SIGNAL_GROUPING_STRATEGY_DATA_ID,
      type: "signal_grouping_strategies",
    },
  },
  strategyId: SIGNAL_GROUPING_STRATEGY_DATA_ID,
};

apiInstance
  .updateSignalGroupingStrategy(params)
  .then((data: v2.SignalGroupingStrategyResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
