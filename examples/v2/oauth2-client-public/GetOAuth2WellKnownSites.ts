/**
 * Get OAuth2 well-known sites returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
configuration.unstableOperations["v2.getOAuth2WellKnownSites"] = true;
const apiInstance = new v2.OAuth2ClientPublicApi(configuration);

apiInstance
  .getOAuth2WellKnownSites()
  .then((data: v2.OAuth2WellKnownSitesResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
