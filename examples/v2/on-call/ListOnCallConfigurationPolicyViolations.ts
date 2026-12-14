/**
 * List violations of an On-Call configuration policy returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listOnCallConfigurationPolicyViolations"] =
  true;
const apiInstance = new v2.OnCallApi(configuration);

const params: v2.OnCallApiListOnCallConfigurationPolicyViolationsRequest = {
  policyId: "3f2c9c3e-5f5b-4c8f-9a5e-2f0e7b0d1a11",
};

apiInstance
  .listOnCallConfigurationPolicyViolations(params)
  .then((data: v2.ConfigurationPolicyViolationGroupsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
