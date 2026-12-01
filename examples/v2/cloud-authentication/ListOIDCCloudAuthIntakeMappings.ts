/**
 * List all Custom OIDC intake mappings returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listOIDCCloudAuthIntakeMappings"] = true;
const apiInstance = new v2.CloudAuthenticationApi(configuration);

apiInstance
  .listOIDCCloudAuthIntakeMappings()
  .then((data: v2.OIDCCloudAuthIntakeMappingsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
