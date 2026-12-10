/**
 * Get a GPU benchmark returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getGPUBenchmark"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

// there is a valid "gpu_benchmark" in the system
const GPU_BENCHMARK_DATA_ID = process.env.GPU_BENCHMARK_DATA_ID as string;

const params: v2.GPUBenchmarksApiGetGPUBenchmarkRequest = {
  benchmarkId: GPU_BENCHMARK_DATA_ID,
};

apiInstance
  .getGPUBenchmark(params)
  .then((data: v2.GpuBenchmarkResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
