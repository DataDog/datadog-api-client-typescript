/**
 * Get a GPU benchmark dataset returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getGPUBenchmarkDataset"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

// there is a valid "gpu_benchmark_dataset" in the system
const GPU_BENCHMARK_DATASET_DATA_ID = process.env
  .GPU_BENCHMARK_DATASET_DATA_ID as string;

const params: v2.GPUBenchmarksApiGetGPUBenchmarkDatasetRequest = {
  datasetId: GPU_BENCHMARK_DATASET_DATA_ID,
};

apiInstance
  .getGPUBenchmarkDataset(params)
  .then((data: v2.GpuBenchmarkDatasetResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
