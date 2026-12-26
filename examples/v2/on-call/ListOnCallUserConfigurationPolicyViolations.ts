/**
 * List configuration policies a user violates returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations[
  "v2.listOnCallUserConfigurationPolicyViolations"
] = true;
const apiInstance = new v2.OnCallApi(configuration);

const params: v2.OnCallApiListOnCallUserConfigurationPolicyViolationsRequest = {
  userId: "00000000-0000-0000-0000-000000000000",
};

apiInstance
  .listOnCallUserConfigurationPolicyViolations(params)
  .then((data: v2.ConfigurationPoliciesResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
