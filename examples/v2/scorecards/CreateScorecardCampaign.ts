/**
 * Create a new campaign returns "Created" response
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

// there is a valid "create_scorecard_rule" in the system
const CREATE_SCORECARD_RULE_DATA_ID = process.env
  .CREATE_SCORECARD_RULE_DATA_ID as string;

const params: v2.ScorecardsApiCreateScorecardCampaignRequest = {
  body: {
    data: {
      attributes: {
        name: "Example-Scorecard",
        key: "examplescorecard",
        ownerId: "550e8400-e29b-41d4-a716-446655440000",
        startDate: new Date(2026, 1, 1, 0, 0, 0, 0),
        priority: "high",
        policyScope: {
          scopes: [
            {
              kind: "service",
              query: "*:*",
            },
          ],
        },
        ruleIds: [CREATE_SCORECARD_RULE_DATA_ID],
      },
      type: "campaign",
    },
  },
};

apiInstance
  .createScorecardCampaign(params)
  .then((data: v2.CampaignResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
