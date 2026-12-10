/**
 * Create a findings notification rule returns "Successfully created the notification rule" response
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
            mode: "manual",
            targets: ["@email@email.com"],
          },
          rule: {
            findingTypes: ["misconfiguration"],
            query: "env:staging",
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
