/**
 * List deployment gate feedback returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listDeploymentGateFeedback"] = true;
const apiInstance = new v2.DeploymentGatesApi(configuration);

const params: v2.DeploymentGatesApiListDeploymentGateFeedbackRequest = {
  id: "1b8b7a52-5f2e-4b55-9d2a-6c7f9e8a1d01",
};

apiInstance
  .listDeploymentGateFeedback(params)
  .then((data: v2.DeploymentGateFeedbackListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
