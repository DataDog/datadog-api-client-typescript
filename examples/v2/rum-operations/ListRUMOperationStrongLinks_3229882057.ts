/**
 * List RUM operation links returns "OK" response with pagination
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.RUMOperationsApi(configuration);

// there is a valid "rum_operation" in the system
const RUM_OPERATION_DATA_ID = process.env.RUM_OPERATION_DATA_ID as string;

const params: v2.RUMOperationsApiListRUMOperationStrongLinksRequest = {
  operationId: RUM_OPERATION_DATA_ID,
  pageLimit: 1,
};

(async () => {
  try {
    for await (const item of apiInstance.listRUMOperationStrongLinksWithPagination(
      params
    )) {
      console.log(item);
    }
  } catch (error) {
    console.error(error);
  }
})();
