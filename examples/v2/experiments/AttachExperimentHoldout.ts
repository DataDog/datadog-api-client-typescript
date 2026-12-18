/**
 * Attach a holdout to an experiment returns "The holdout was attached." response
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

// there is a valid "holdout" in the system
const HOLDOUT_DATA_ID = process.env.HOLDOUT_DATA_ID as string;

const params: v2.ExperimentsApiAttachExperimentHoldoutRequest = {
  body: {
    data: {
      id: HOLDOUT_DATA_ID,
      type: "experiment-holdouts",
    },
  },
  experimentId: CONFIGURED_EXPERIMENT_DATA_ID,
};

apiInstance
  .attachExperimentHoldout(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
