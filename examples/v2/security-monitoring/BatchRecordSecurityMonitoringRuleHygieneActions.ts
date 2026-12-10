/**
 * Record hygiene actions for a batch of rules returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.SecurityMonitoringApi(configuration);

const params: v2.SecurityMonitoringApiBatchRecordSecurityMonitoringRuleHygieneActionsRequest =
  {
    body: {
      data: {
        attributes: {
          actions: [
            {
              action: "NO_ACTION",
              note: "Cleared by the API spec test suite.",
              ruleId: "def-000-ijp",
            },
          ],
        },
        type: "batch_rule_hygiene_action_request",
      },
    },
  };

apiInstance
  .batchRecordSecurityMonitoringRuleHygieneActions(params)
  .then((data: v2.SecurityMonitoringRuleHygieneActionListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
