/**
 * Get data observability monitor run status returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getDataObservabilityMonitorRunStatus"] =
  true;
const apiInstance = new v2.DataObservabilityApi(configuration);

const params: v2.DataObservabilityApiGetDataObservabilityMonitorRunStatusRequest =
  {
    runId: "run_id",
  };

apiInstance
  .getDataObservabilityMonitorRunStatus(params)
  .then((data: v2.GetDataObservabilityMonitorRunStatusResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
