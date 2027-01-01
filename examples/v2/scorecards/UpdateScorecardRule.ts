/**
 * Update an existing scorecard rule returns "Rule updated successfully" response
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

const params: v2.ScorecardsApiUpdateScorecardRuleRequest = {
  body: {
    data: {
      type: "rule",
      attributes: {
        name: "Team Defined",
        enabled: true,
        scorecardId: "q8MQxk8TCqrHnWkp",
        scorecardName: "Deployments automated via Deployment Trains",
        level: 2,
        policyScope: {
          scopes: [
            {
              kind: "service",
              query: "team:my-team",
            },
          ],
        },
        policyType: "ddsql",
        policyDefinition:
          "SELECT 'service' AS entity_kind, service.name AS entity_key, CASE WHEN service.name IN (SELECT service_name FROM dd.service_deployments) THEN 'pass' ELSE 'fail' END AS state FROM dd.services AS service WHERE service.is_archived = FALSE",
      },
    },
  },
  ruleId: "rule_id",
};

apiInstance
  .updateScorecardRule(params)
  .then((data: v2.UpdateRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
