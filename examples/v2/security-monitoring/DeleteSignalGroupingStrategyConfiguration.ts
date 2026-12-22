/**
 * Reset a signal grouping strategy configuration returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations[
  "v2.deleteSignalGroupingStrategyConfiguration"
] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

// there is a valid "signal_grouping_strategy_configuration" in the system
const SIGNAL_GROUPING_STRATEGY_CONFIGURATION_DATA_ATTRIBUTES_VERSION = parseInt(
  process.env
    .SIGNAL_GROUPING_STRATEGY_CONFIGURATION_DATA_ATTRIBUTES_VERSION as string
);

const params: v2.SecurityMonitoringApiDeleteSignalGroupingStrategyConfigurationRequest =
  {
    strategyId: "repeated_detection",
    version: SIGNAL_GROUPING_STRATEGY_CONFIGURATION_DATA_ATTRIBUTES_VERSION,
  };

apiInstance
  .deleteSignalGroupingStrategyConfiguration(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
