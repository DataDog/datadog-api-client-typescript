/**
 * Update holdout analysis plan returns "OK" response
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

const params: v2.ExperimentsApiUpdateHoldoutAnalysisPlanRequest = {
  body: {
    data: {
      attributes: {
        confidenceLevel: 0.9,
        isCupedEnabled: true,
      },
      id: HOLDOUT_DATA_ID,
      type: "analysis-plans",
    },
  },
  holdoutId: HOLDOUT_DATA_ID,
};

apiInstance
  .updateHoldoutAnalysisPlan(params)
  .then((data: v2.ExperimentsHoldoutAnalysisPlanV2MutationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
