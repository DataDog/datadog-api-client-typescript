/**
 * Create a GPU benchmark returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createGPUBenchmark"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiCreateGPUBenchmarkRequest = {
  body: {
    data: {
      attributes: {
        deployment: {
          datacenter: "us-east-1",
          env: "prod",
          name: "llama-70b-vllm",
          namespace: "inference",
          source: "vllm",
          tagKey: "service",
        },
        endpoint: {
          extraBody: {
            temperature: "0",
            top_p: "1",
          },
          headers: [
            {
              name: "Authorization",
              value: "Bearer <token>",
            },
          ],
          model: "meta-llama/Llama-3.1-8B-Instruct",
          serverMetricsUrls: [
            "http://llama-70b-vllm-worker.inference.svc:8000/metrics",
          ],
          streaming: true,
          url: "https://inference.example.com/v1",
        },
        gpu: {
          count: 8,
          hourPriceUsd: 5.5,
          type: "B200",
        },
        location: {
          orchClusterId: "9f2b3c1e-6a2d-4c7e-9a1f-2b3c4d5e6f70",
          type: "datadog",
        },
        maxDurationSeconds: 600,
        name: "Llama 70B on H100",
        schedule: {
          cron: "0 6 * * *",
          paused: false,
        },
        tags: ["team:inference", "cost_center:ml-platform"],
        targets: {
          itlMs: 50,
          ttftMs: 500,
        },
        workload: {
          concurrency: 8,
          dataset: {
            datasetId: "3f8b2c1e-6d4a-4e9b-8c7f-1a2b3c4d5e6f",
            replay: "concurrency",
          },
          datasetEntries: 1000,
          forceMinTokens: false,
          inputTokens: {
            mean: 1024,
            stddev: 0,
          },
          outputTokens: {
            mean: 1024,
            stddev: 0,
          },
          randomSeed: 42,
          requestCount: 1000,
          scenario: {
            context: "1m",
            durationSeconds: 1800,
            name: "agentx",
          },
          turns: {
            mean: 1024,
            stddev: 0,
          },
          warmupConcurrency: 4,
          warmupRequestCount: 10,
        },
      },
      type: "gpu_benchmarks",
    },
  },
};

apiInstance
  .createGPUBenchmark(params)
  .then((data: v2.GpuBenchmarkResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
