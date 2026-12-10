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
      id: "abcd1234-0000-0000-abcd-1234abcd5678",
      type: "rum_archive_config",
    },
  },
  appId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .updateRUMArchiveConfig(params)
  .then((data: v2.RumArchiveConfigResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
