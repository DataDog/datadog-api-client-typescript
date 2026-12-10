/**
 * Upload a GPU benchmark dataset part returns "OK" response
 */

import * as fs from "fs";
import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.uploadGPUBenchmarkDatasetPart"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiUploadGPUBenchmarkDatasetPartRequest = {
  datasetId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  part: 9223372036854775807,
  file: {
    data: Buffer.from(
      fs.readFileSync("gpu-benchmark-dataset-part.jsonl", "utf8")
    ),
    name: "gpu-benchmark-dataset-part.jsonl",
  },
};

apiInstance
  .uploadGPUBenchmarkDatasetPart(params)
  .then((data: v2.GpuBenchmarkDatasetPartResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
