/**
 * ListActionPlatformBundles returns a collection
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const apiInstance = new v2.ActionPlatformApi(configuration);

apiInstance
  .listActionPlatformBundles()
  .then((data: v2.ActionPlatformCatalogResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
