/**
 * Create a Custom OIDC intake mapping with workload capabilities
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createOIDCCloudAuthIntakeMapping"] = true;
const apiInstance = new v2.CloudAuthenticationApi(configuration);

// there is a valid "oidc_cloud_auth_provider" in the system
const OIDC_CLOUD_AUTH_PROVIDER_DATA_ID = process.env
  .OIDC_CLOUD_AUTH_PROVIDER_DATA_ID as string;

const params: v2.CloudAuthenticationApiCreateOIDCCloudAuthIntakeMappingRequest =
  {
    body: {
      data: {
        type: "custom_oidc_intake_mapping",
        attributes: {
          providerId: OIDC_CLOUD_AUTH_PROVIDER_DATA_ID,
          claimMatchers: [
            {
              claim: "sub",
              mode: "exact",
              values: ["system:serviceaccount:agents:example-par-agent"],
            },
          ],
          capabilities: ["par_enrollment"],
        },
      },
    },
  };

apiInstance
  .createOIDCCloudAuthIntakeMapping(params)
  .then((data: v2.OIDCCloudAuthIntakeMappingResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
