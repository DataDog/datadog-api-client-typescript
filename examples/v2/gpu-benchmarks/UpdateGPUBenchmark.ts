/**
 * Update a GPU benchmark returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateGPUBenchmark"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

// there is a valid "gpu_benchmark" in the system
const GPU_BENCHMARK_DATA_ID = process.env.GPU_BENCHMARK_DATA_ID as string;

const params: v2.GPUBenchmarksApiUpdateGPUBenchmarkRequest = {
  body: {
    data: {
      id: GPU_BENCHMARK_DATA_ID,
      type: "gpu_benchmarks",
      attributes: {
        name: "Example-GPU-Benchmark-renamed",
      },
    },
  },
  benchmarkId: GPU_BENCHMARK_DATA_ID,
};

apiInstance
  .updateGPUBenchmark(params)
  .then((data: v2.GpuBenchmarkResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
