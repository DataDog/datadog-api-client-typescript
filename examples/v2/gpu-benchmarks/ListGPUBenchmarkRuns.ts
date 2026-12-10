/**
 * List the runs of a GPU benchmark returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listGPUBenchmarkRuns"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

// there is a valid "gpu_benchmark" in the system
const GPU_BENCHMARK_DATA_ID = process.env.GPU_BENCHMARK_DATA_ID as string;

const params: v2.GPUBenchmarksApiListGPUBenchmarkRunsRequest = {
  benchmarkId: GPU_BENCHMARK_DATA_ID,
};

apiInstance
  .listGPUBenchmarkRuns(params)
  .then((data: v2.GpuBenchmarkRunsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
