/**
 * Complete a GPU benchmark dataset upload returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.completeGPUBenchmarkDataset"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiCompleteGPUBenchmarkDatasetRequest = {
  body: {
    data: {
      attributes: {
        partCount: 3,
      },
      id: "00000000-0000-0000-0000-000000000000",
      type: "gpu_benchmark_datasets",
    },
  },
  datasetId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .completeGPUBenchmarkDataset(params)
  .then((data: v2.GpuBenchmarkDatasetResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
