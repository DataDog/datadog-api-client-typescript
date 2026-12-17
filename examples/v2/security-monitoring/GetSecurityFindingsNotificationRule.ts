/**
 * Get a findings notification rule returns "Successfully retrieved the notification rule" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getSecurityFindingsNotificationRule"] =
  true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

// there is a valid "valid_finding_notification_rule" in the system
const VALID_FINDING_NOTIFICATION_RULE_DATA_ID = process.env
  .VALID_FINDING_NOTIFICATION_RULE_DATA_ID as string;

const params: v2.SecurityMonitoringApiGetSecurityFindingsNotificationRuleRequest =
  {
    notificationRuleId: VALID_FINDING_NOTIFICATION_RULE_DATA_ID,
  };

apiInstance
  .getSecurityFindingsNotificationRule(params)
  .then((data: v2.FindingNotificationRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
