/**
 * Get a holdout returns "OK" response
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

// there is a valid "holdout" in the system
const HOLDOUT_DATA_ID = process.env.HOLDOUT_DATA_ID as string;

const params: v2.ExperimentsApiGetHoldoutRequest = {
  holdoutId: HOLDOUT_DATA_ID,
  include: "configuration",
};

apiInstance
  .getHoldout(params)
  .then((data: v2.ExperimentsHoldoutV2DTO) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
