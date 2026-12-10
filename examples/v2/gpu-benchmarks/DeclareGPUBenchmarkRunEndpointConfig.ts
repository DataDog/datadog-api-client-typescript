/**
 * Declare a run's endpoint configuration returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.declareGPUBenchmarkRunEndpointConfig"] =
  true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiDeclareGPUBenchmarkRunEndpointConfigRequest = {
  body: {
    data: {
      attributes: {
        capturedAt: new Date(2026, 11, 23, 15, 0, 0, 0),
        engine: "vllm",
        engineVersion: "a6a8c560",
        groups: [
          {
            blockSize: 16,
            dataParallel: 1,
            expertParallel: 1,
            gpuMemoryUtilization: 0.9,
            gpuModel: "NVIDIA H100 80GB HBM3",
            gpusPerReplica: 8,
            image: "vllm/vllm-openai:v0.6.3",
            instanceType: "p5.48xlarge",
            kvCacheDtype: "fp8",
            kvCacheSizeTokens: 1048576,
            kvOffloading: "lmcache",
            maxBatchedTokens: 8192,
            maxModelLen: 131072,
            maxNumSeqs: 256,
            pipelineParallel: 1,
            prefixCaching: true,
            quantization: "fp8",
            replicas: 2,
            role: "aggregated",
            settings: [
              {
                name: "engine.hicache_size",
                value: "120",
              },
            ],
            speculativeDecoding: "eagle",
            tensorParallel: 8,
          },
        ],
        model: "datadog/scout-1.0",
        source: "baseten_api",
      },
      id: "0c1d2e3f-4a5b-4c6d-8e7f-a0b1c2d3e4f5",
      type: "gpu_benchmark_endpoint_configs",
    },
  },
  runId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .declareGPUBenchmarkRunEndpointConfig(params)
  .then((data: v2.GpuBenchmarkRunResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
