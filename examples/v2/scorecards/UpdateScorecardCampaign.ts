/**
 * Update a campaign returns "OK" response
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

const params: v2.ScorecardsApiUpdateScorecardCampaignRequest = {
  body: {
    data: {
      type: "campaign",
      attributes: {
        name: "Q1 Security Campaign",
        key: "q1-security-2024",
        description: "Campaign to improve security posture for Q1 2024.",
        guidance: "Please ensure all services pass the security requirements.",
        ownerId: "550e8400-e29b-41d4-a716-446655440000",
        entityScope: "kind:service AND team:platform",
        policyScope: {
          scopes: [
            {
              kind: "service",
              query: "team:my-team",
            },
          ],
        },
        priority: "high",
        status: "in_progress",
        startDate: new Date(2024, 1, 1, 0, 0, 0, 0),
        dueDate: new Date(2024, 3, 31, 23, 59, 59, 0),
        ruleIds: ["q8MQxk8TCqrHnWkx", "r9NRyl9UDrsIoXly"],
      },
    },
  },
  campaignId: "c10ODp0VCrrIpXmz",
};

apiInstance
  .updateScorecardCampaign(params)
  .then((data: v2.CampaignResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
