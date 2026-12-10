/**
 * Get the health of a batch of rules returns "OK" response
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

// there is a valid "rule_health" in the system
const RULE_HEALTH_ATTRIBUTES_RULEID = process.env
  .RULE_HEALTH_ATTRIBUTES_RULEID as string;

const params: v2.SecurityMonitoringApiBatchGetSecurityMonitoringRuleHealthRequest =
  {
    body: {
      data: {
        attributes: {
          ruleIds: [RULE_HEALTH_ATTRIBUTES_RULEID],
        },
        type: "batch_get_rule_health_request",
      },
    },
  };

apiInstance
  .batchGetSecurityMonitoringRuleHealth(params)
  .then((data: v2.SecurityMonitoringRuleHealthListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
