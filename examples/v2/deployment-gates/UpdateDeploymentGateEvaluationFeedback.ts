/**
 * Update deployment gate evaluation feedback returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateDeploymentGateEvaluationFeedback"] =
  true;
const apiInstance = new v2.DeploymentGatesApi(configuration);

const params: v2.DeploymentGatesApiUpdateDeploymentGateEvaluationFeedbackRequest =
  {
    body: {
      data: {
        id: "4e1eac85-8c51-4e88-a05d-9fac2b1d4a04",
        type: "deployment_gate_feedback",
        attributes: {
          verdict: "incorrect",
          feedback: "false_positive",
          comment: "Confirmed as a real regression after checking error logs.",
        },
      },
    },
    id: "7853af70-e6bf-49d8-a6cc-1b9b50ef0537",
    feedbackId: "4e1eac85-8c51-4e88-a05d-9fac2b1d4a04",
  };

apiInstance
  .updateDeploymentGateEvaluationFeedback(params)
  .then((data: v2.DeploymentGateFeedbackResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
