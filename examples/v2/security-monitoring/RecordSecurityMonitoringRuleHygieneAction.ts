/**
 * Record a rule's hygiene action returns "Created" response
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

const params: v2.SecurityMonitoringApiRecordSecurityMonitoringRuleHygieneActionRequest =
  {
    body: {
      data: {
        attributes: {
          action: "NO_ACTION",
          note: "Cleared by the API spec test suite.",
        },
        type: "rule_hygiene_action",
      },
    },
    ruleId: "def-000-ijp",
  };

apiInstance
  .recordSecurityMonitoringRuleHygieneAction(params)
  .then((data: v2.SecurityMonitoringRuleHygieneActionResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
