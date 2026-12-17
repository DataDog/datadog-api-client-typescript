/**
 * Get a rule's health returns "OK" response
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

const params: v2.SecurityMonitoringApiGetSecurityMonitoringRuleHealthRequest = {
  ruleId: RULE_HEALTH_ATTRIBUTES_RULEID,
  includeLogCounts: true,
  includeFieldGates: true,
};

apiInstance
  .getSecurityMonitoringRuleHealth(params)
  .then((data: v2.SecurityMonitoringRuleHealthResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
