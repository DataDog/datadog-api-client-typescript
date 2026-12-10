/**
 * Start a GPU benchmark sweep returns "Accepted" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createGPUBenchmarkSweep"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiCreateGPUBenchmarkSweepRequest = {
  body: {
    data: {
      attributes: {
        concurrencyLevels: [1, 2, 4, 8, 16, 32, 64],
        goodputThreshold: 0.95,
        kind: "search",
        maxConcurrency: 64,
        minConcurrency: 1,
      },
      type: "gpu_benchmark_sweeps",
    },
  },
  benchmarkId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .createGPUBenchmarkSweep(params)
  .then((data: v2.GpuBenchmarkSweepResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
