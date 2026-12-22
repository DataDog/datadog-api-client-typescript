/**
 * Get a signal grouping strategy returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getSignalGroupingStrategy"] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

// there is a valid "signal_grouping_strategy" in the system
const SIGNAL_GROUPING_STRATEGY_DATA_ID = process.env
  .SIGNAL_GROUPING_STRATEGY_DATA_ID as string;

const params: v2.SecurityMonitoringApiGetSignalGroupingStrategyRequest = {
  strategyId: SIGNAL_GROUPING_STRATEGY_DATA_ID,
};

apiInstance
  .getSignalGroupingStrategy(params)
  .then((data: v2.SignalGroupingStrategyResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
