/**
 * List GPU benchmark datasets returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listGPUBenchmarkDatasets"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

apiInstance
  .listGPUBenchmarkDatasets()
  .then((data: v2.GpuBenchmarkDatasetsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
