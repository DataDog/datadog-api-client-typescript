/**
 * Create a findings notification rule with dynamic routing returns "Successfully created the notification rule" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createSecurityFindingsNotificationRule"] =
  true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

const params: v2.SecurityMonitoringApiCreateSecurityFindingsNotificationRuleRequest =
  {
    body: {
      data: {
        attributes: {
          aggregation: {
            window: 0,
          },
          enabled: true,
          name: "Example-Security-Monitoring",
          routing: {
            fallback: "@slack-fallback",
            mode: "dynamic",
          },
          rule: {
            findingTypes: ["static_code_vulnerability"],
            query: "@risk.has_exploit_available:true @severity:critical",
          },
        },
        type: "notification_rules",
      },
    },
  };

apiInstance
  .createSecurityFindingsNotificationRule(params)
  .then((data: v2.FindingNotificationRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
