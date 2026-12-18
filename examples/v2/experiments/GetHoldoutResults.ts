/**
 * Get holdout results returns "OK" response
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

const params: v2.ExperimentsApiGetHoldoutResultsRequest = {
  holdoutId: "f1f2f3f4-0000-0000-0000-000000000000",
  phase: "primary",
};

apiInstance
  .getHoldoutResults(params)
  .then((data: v2.ExperimentsHoldoutVariantResultsV2DTOArray) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
