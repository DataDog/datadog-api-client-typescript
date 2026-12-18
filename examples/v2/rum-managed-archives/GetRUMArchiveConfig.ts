/**
 * Get an archive configuration returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const apiInstance = new v2.RUMManagedArchivesApi(configuration);

const params: v2.RUMManagedArchivesApiGetRUMArchiveConfigRequest = {
  appId: "15941ba1-e256-4701-9443-96c824b13e88",
};

apiInstance
  .getRUMArchiveConfig(params)
  .then((data: v2.RUMArchiveConfigResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
