/**
 * Create or update an archive configuration returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const apiInstance = new v2.RUMManagedArchivesApi(configuration);

const params: v2.RUMManagedArchivesApiUpdateRUMArchiveConfigRequest = {
  body: {
    data: {
      attributes: {
        enabled: true,
        retentionDays: 90,
      },
      id: "15941ba1-e256-4701-9443-96c824b13e88",
      type: "rum_archive_config",
    },
  },
  appId: "15941ba1-e256-4701-9443-96c824b13e88",
};

apiInstance
  .updateRUMArchiveConfig(params)
  .then((data: v2.RUMArchiveConfigResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
