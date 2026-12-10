/**
 * Test the connection to an endpoint returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.testGPUBenchmarkConnection"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiTestGPUBenchmarkConnectionRequest = {
  body: {
    data: {
      attributes: {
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
      },
      type: "gpu_benchmark_connection_tests",
    },
  },
};

apiInstance
  .testGPUBenchmarkConnection(params)
  .then((data: v2.GpuBenchmarkConnectionTestResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
