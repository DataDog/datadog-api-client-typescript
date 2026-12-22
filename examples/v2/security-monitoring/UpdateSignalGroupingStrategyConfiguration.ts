/**
 * Update a signal grouping strategy configuration returns "OK" response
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
  "v2.updateSignalGroupingStrategyConfiguration"
] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

const params: v2.SecurityMonitoringApiUpdateSignalGroupingStrategyConfigurationRequest =
  {
    body: {
      data: {
        id: "repeated_detection",
        type: "signal_grouping_strategies_configuration",
        attributes: {
          values: {
            lookback: "86400",
          },
        },
      },
    },
    strategyId: "repeated_detection",
  };

apiInstance
  .updateSignalGroupingStrategyConfiguration(params)
  .then((data: v2.SignalGroupingStrategyConfigurationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
