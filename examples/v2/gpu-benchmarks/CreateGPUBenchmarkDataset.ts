/**
 * Create a GPU benchmark dataset returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createGPUBenchmarkDataset"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiCreateGPUBenchmarkDatasetRequest = {
  body: {
    data: {
      attributes: {
        format: "mooncake_trace",
        hasTimestamps: true,
        location: {
          orchClusterId: "9f2b3c1e-6a2d-4c7e-9a1f-2b3c4d5e6f70",
          type: "datadog",
        },
        name: "Production chat traffic",
        volume: {
          claimName: "datadog-gpu-benchmark-datasets",
          path: "2026-11/traces.jsonl",
        },
      },
      type: "gpu_benchmark_datasets",
    },
  },
};

apiInstance
  .createGPUBenchmarkDataset(params)
  .then((data: v2.GpuBenchmarkDatasetResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
