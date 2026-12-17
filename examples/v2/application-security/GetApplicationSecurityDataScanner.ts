/**
 * Get an API data scanner returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getApplicationSecurityDataScanner"] = true;
const apiInstance = new v2.ApplicationSecurityApi(configuration);

const params: v2.ApplicationSecurityApiGetApplicationSecurityDataScannerRequest =
  {
    scannerId: "scanner_id",
  };

apiInstance
  .getApplicationSecurityDataScanner(params)
  .then((data: v2.ApplicationSecurityDataScannerResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
