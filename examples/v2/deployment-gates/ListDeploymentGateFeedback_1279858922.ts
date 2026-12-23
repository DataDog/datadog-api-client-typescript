/**
 * List deployment gate feedback returns "OK" response with pagination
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

(async () => {
  try {
    for await (const item of apiInstance.listDeploymentGateFeedbackWithPagination(
      params
    )) {
      console.log(item);
    }
  } catch (error) {
    console.error(error);
  }
})();
