/**
 * Update a Model Lab run returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateModelLabRun"] = true;
const apiInstance = new v2.ModelLabAPIApi(configuration);

const params: v2.ModelLabAPIApiUpdateModelLabRunRequest = {
  body: {
    data: {
      id: "42",
      type: "runs",
      attributes: {
        name: "llama-8b sweep 3",
      },
    },
  },
  runId: 42,
};

apiInstance
  .updateModelLabRun(params)
  .then((data: v2.ModelLabRunResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
