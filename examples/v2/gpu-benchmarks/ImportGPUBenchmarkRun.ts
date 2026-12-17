/**
 * Import a GPU benchmark run returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.importGPUBenchmarkRun"] = true;
const apiInstance = new v2.GPUBenchmarksApi(configuration);

const params: v2.GPUBenchmarksApiImportGPUBenchmarkRunRequest = {
  benchmarkId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .importGPUBenchmarkRun(params)
  .then((data: v2.GpuBenchmarkRunResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
