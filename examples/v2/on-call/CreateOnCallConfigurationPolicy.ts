/**
 * Create an On-Call configuration policy returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createOnCallConfigurationPolicy"] = true;
const apiInstance = new v2.OnCallApi(configuration);

const params: v2.OnCallApiCreateOnCallConfigurationPolicyRequest = {
  body: {
    data: {
      attributes: {
        enabled: true,
        enforced: true,
        policyType: "notification_profile",
        scope: {
          channel: "push",
          maxDelayMinutes: 5,
          urgency: "high",
        },
      },
      relationships: {
        teams: {
          data: [
            {
              id: "00000000-da3a-0000-0000-000000000000",
              type: "teams",
            },
          ],
        },
      },
      type: "configuration_policies",
    },
  },
};

apiInstance
  .createOnCallConfigurationPolicy(params)
  .then((data: v2.ConfigurationPolicyResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
