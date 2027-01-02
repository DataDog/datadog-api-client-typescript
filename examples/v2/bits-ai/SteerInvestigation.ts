/**
 * Steer a Bits AI investigation returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.steerInvestigation"] = true;
const apiInstance = new v2.BitsAIApi(configuration);

const params: v2.BitsAIApiSteerInvestigationRequest = {
  body: {
    data: {
      attributes: {
        message: "Focus on the checkout service.",
      },
      type: "steer_investigation_request",
    },
  },
  id: "id",
};

apiInstance
  .steerInvestigation(params)
  .then((data: v2.SteerInvestigationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
