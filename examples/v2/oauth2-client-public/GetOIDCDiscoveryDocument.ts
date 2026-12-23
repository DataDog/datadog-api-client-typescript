/**
 * Get OpenID Connect provider metadata returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
configuration.unstableOperations["v2.getOIDCDiscoveryDocument"] = true;
const apiInstance = new v2.OAuth2ClientPublicApi(configuration);

apiInstance
  .getOIDCDiscoveryDocument()
  .then((data: v2.OIDCDiscoveryDocument) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
