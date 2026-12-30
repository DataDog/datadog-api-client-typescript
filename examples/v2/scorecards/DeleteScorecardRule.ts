/**
 * Delete a rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.ScorecardsApi(configuration);

// there is a valid "rule_in_new_scorecard" in the system
const RULE_IN_NEW_SCORECARD_DATA_ID = process.env
  .RULE_IN_NEW_SCORECARD_DATA_ID as string;

const params: v2.ScorecardsApiDeleteScorecardRuleRequest = {
  ruleId: RULE_IN_NEW_SCORECARD_DATA_ID,
};

apiInstance
  .deleteScorecardRule(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
