/**
 * Validate a notification rule change returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.validateOnCallConfigurationPolicies"] =
  true;
const apiInstance = new v2.OnCallApi(configuration);

const params: v2.OnCallApiValidateOnCallConfigurationPoliciesRequest = {
  body: {
    data: {
      attributes: {
        notificationRule: {
          category: "high_urgency",
          channelType: "email",
          delayMinutes: 15,
        },
        notificationRuleId: "1562fab3-a8c2-49e2-8f3a-28dcda2405e2",
        policyType: "notification_profile",
      },
      type: "configuration_policy_validations",
    },
  },
};

apiInstance
  .validateOnCallConfigurationPolicies(params)
  .then((data: v2.ConfigurationPolicyValidationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
