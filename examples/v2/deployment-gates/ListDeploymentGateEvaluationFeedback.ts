/**
 * List deployment gate evaluation feedback returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listDeploymentGateEvaluationFeedback"] =
  true;
const apiInstance = new v2.DeploymentGatesApi(configuration);

const params: v2.DeploymentGatesApiListDeploymentGateEvaluationFeedbackRequest =
  {
    id: "7853af70-e6bf-49d8-a6cc-1b9b50ef0537",
  };

apiInstance
  .listDeploymentGateEvaluationFeedback(params)
  .then((data: v2.DeploymentGateEvaluationFeedbackListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
