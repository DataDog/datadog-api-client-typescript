/**
 * Delete a GPU benchmark dataset returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteGPUBenchmarkDataset"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

// there is a valid "gpu_benchmark_dataset" in the system
const GPU_BENCHMARK_DATASET_DATA_ID = process.env
  .GPU_BENCHMARK_DATASET_DATA_ID as string;

const params: v2.GPUBenchmarksApiDeleteGPUBenchmarkDatasetRequest = {
  datasetId: GPU_BENCHMARK_DATASET_DATA_ID,
};

apiInstance
  .deleteGPUBenchmarkDataset(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
