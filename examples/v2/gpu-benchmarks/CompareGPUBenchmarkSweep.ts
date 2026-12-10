/**
 * Compare a GPU benchmark sweep returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.compareGPUBenchmarkSweep"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiCompareGPUBenchmarkSweepRequest = {
  sweepId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .compareGPUBenchmarkSweep(params)
  .then((data: v2.GpuBenchmarkSweepComparisonResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
