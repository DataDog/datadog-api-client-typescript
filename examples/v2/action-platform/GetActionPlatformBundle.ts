/**
 * Get an action bundle manifest returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const apiInstance = new v2.ActionPlatformApi(configuration);

const params: v2.ActionPlatformApiGetActionPlatformBundleRequest = {
  bundleName: "bundle_name",
};

apiInstance
  .getActionPlatformBundle(params)
  .then((data: v2.ActionPlatformCatalogBundleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
