/**
 * Create deployment gate evaluation feedback returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createDeploymentGateEvaluationFeedback"] =
  true;
const apiInstance = new v2.DeploymentGatesApi(configuration);

const params: v2.DeploymentGatesApiCreateDeploymentGateEvaluationFeedbackRequest =
  {
    body: {
      data: {
        id: "9f3c7e12-4a8b-4d6e-91c2-3b5a7d9e0f12",
        type: "gate_evaluation_feedback",
        attributes: {
          verdict: "incorrect",
          ruleEvaluationId: "2c9c8b63-6a3f-4c66-8e3b-7d8a0f9b2e02",
          comment:
            "Monitor fired due to a planned load test rather than a deployment regression.",
          notificationKind: "blocking",
        },
      },
    },
    id: "7853af70-e6bf-49d8-a6cc-1b9b50ef0537",
  };

apiInstance
  .createDeploymentGateEvaluationFeedback(params)
  .then((data: v2.DeploymentGateFeedbackResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
