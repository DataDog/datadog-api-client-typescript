/**
 * Link a workflow to a rule returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.linkWorkflowToScorecardRule"] = true;
const apiInstance = new v2.ScorecardsApi(configuration);

// there is a valid "create_scorecard_rule" in the system
const CREATE_SCORECARD_RULE_DATA_ID = process.env
  .CREATE_SCORECARD_RULE_DATA_ID as string;

const params: v2.ScorecardsApiLinkWorkflowToScorecardRuleRequest = {
  ruleId: CREATE_SCORECARD_RULE_DATA_ID,
  workflowId: "9a3f1b2c-4d5e-4f60-8a7b-1c2d3e4f5a6b",
};

apiInstance
  .linkWorkflowToScorecardRule(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
