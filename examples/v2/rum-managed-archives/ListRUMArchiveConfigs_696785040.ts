/**
 * List archive configurations returns "OK" response with pagination
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const apiInstance = new v2.RUMManagedArchivesApi(configuration);

const params: v2.RUMManagedArchivesApiListRUMArchiveConfigsRequest = {
  pageSize: 1,
};

(async () => {
  try {
    for await (const item of apiInstance.listRUMArchiveConfigsWithPagination(
      params
    )) {
      console.log(item);
    }
  } catch (error) {
    console.error(error);
  }
})();
