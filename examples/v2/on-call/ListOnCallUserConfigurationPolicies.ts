/**
 * List On-Call configuration policies for a user returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listOnCallUserConfigurationPolicies"] =
  true;
const apiInstance = new v2.OnCallApi(configuration);

const params: v2.OnCallApiListOnCallUserConfigurationPoliciesRequest = {
  userId: "00000000-0000-0000-0000-000000000000",
};

apiInstance
  .listOnCallUserConfigurationPolicies(params)
  .then((data: v2.UserConfigurationPoliciesResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
