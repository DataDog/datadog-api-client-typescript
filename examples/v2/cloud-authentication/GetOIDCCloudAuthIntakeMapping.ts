/**
 * Get a Custom OIDC intake mapping returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getOIDCCloudAuthIntakeMapping"] = true;
const apiInstance = new v2.CloudAuthenticationApi(configuration);

// there is a valid "oidc_cloud_auth_intake_mapping" in the system
const OIDC_CLOUD_AUTH_INTAKE_MAPPING_DATA_ID = process.env
  .OIDC_CLOUD_AUTH_INTAKE_MAPPING_DATA_ID as string;

const params: v2.CloudAuthenticationApiGetOIDCCloudAuthIntakeMappingRequest = {
  intakeMappingId: OIDC_CLOUD_AUTH_INTAKE_MAPPING_DATA_ID,
};

apiInstance
  .getOIDCCloudAuthIntakeMapping(params)
  .then((data: v2.OIDCCloudAuthIntakeMappingResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
