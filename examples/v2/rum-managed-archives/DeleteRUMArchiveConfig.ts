/**
 * Delete an archive configuration returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const apiInstance = new v2.RUMManagedArchivesApi(configuration);

const params: v2.RUMManagedArchivesApiDeleteRUMArchiveConfigRequest = {
  appId: "15941ba1-e256-4701-9443-96c824b13e88",
};

apiInstance
  .deleteRUMArchiveConfig(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
