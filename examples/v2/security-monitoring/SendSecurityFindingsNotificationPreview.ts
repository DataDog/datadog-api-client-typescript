/**
 * Send a findings notification preview returns "Successfully sent the notification preview" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.sendSecurityFindingsNotificationPreview"] =
  true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

const params: v2.SecurityMonitoringApiSendSecurityFindingsNotificationPreviewRequest =
  {
    body: {
      data: {
        attributes: {
          aggregation: {
            window: 86400000,
          },
          name: "Rule 1",
          routing: {
            mode: "manual",
            targets: ["@slack-test"],
          },
          rule: {
            findingTypes: ["misconfiguration"],
            query: "@severity:critical env:prod",
          },
        },
        type: "notification_rules",
      },
    },
  };

apiInstance
  .sendSecurityFindingsNotificationPreview(params)
  .then((data: v2.FindingNotificationPreviewResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
