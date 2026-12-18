/**
 * Update experiment holdout evaluation order returns "OK" response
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

// there is a valid "configured_experiment" in the system
const CONFIGURED_EXPERIMENT_DATA_ID = process.env
  .CONFIGURED_EXPERIMENT_DATA_ID as string;

// there is a valid "holdout_with_experiment" in the system
const HOLDOUT_WITH_EXPERIMENT_DATA_ID = process.env
  .HOLDOUT_WITH_EXPERIMENT_DATA_ID as string;

const params: v2.ExperimentsApiUpdateExperimentHoldoutOrderRequest = {
  body: {
    data: {
      attributes: {
        holdoutIds: [HOLDOUT_WITH_EXPERIMENT_DATA_ID],
      },
      type: "experiment-holdout-orders",
    },
  },
  experimentId: CONFIGURED_EXPERIMENT_DATA_ID,
};

apiInstance
  .updateExperimentHoldoutOrder(params)
  .then((data: v2.ExperimentsExperimentHoldoutV2DTOArray) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
