/**
 * Refresh holdout results returns "Accepted" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.ExperimentsApi(configuration);

const params: v2.ExperimentsApiRefreshHoldoutResultsRequest = {
  holdoutId: "f1f2f3f4-0000-0000-0000-000000000000",
};

apiInstance
  .refreshHoldoutResults(params)
  .then((data: v2.ExperimentsHoldoutResultsRefreshV2DTO) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
