/**
 * Delete a user-defined signal grouping strategy returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteSignalGroupingStrategy"] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

// there is a valid "signal_grouping_strategy" in the system
const SIGNAL_GROUPING_STRATEGY_DATA_ATTRIBUTES_VERSION = parseInt(
  process.env.SIGNAL_GROUPING_STRATEGY_DATA_ATTRIBUTES_VERSION as string
);
const SIGNAL_GROUPING_STRATEGY_DATA_ID = process.env
  .SIGNAL_GROUPING_STRATEGY_DATA_ID as string;

const params: v2.SecurityMonitoringApiDeleteSignalGroupingStrategyRequest = {
  strategyId: SIGNAL_GROUPING_STRATEGY_DATA_ID,
  version: SIGNAL_GROUPING_STRATEGY_DATA_ATTRIBUTES_VERSION,
};

apiInstance
  .deleteSignalGroupingStrategy(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
