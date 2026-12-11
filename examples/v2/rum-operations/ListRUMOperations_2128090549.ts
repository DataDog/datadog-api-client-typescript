/**
 * Search RUM operations returns "OK" response with pagination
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

const params: v2.RUMOperationsApiListRUMOperationsRequest = {
  query: "examplerumoperation",
  pageLimit: 1,
};

(async () => {
  try {
    for await (const item of apiInstance.listRUMOperationsWithPagination(
      params
    )) {
      console.log(item);
    }
  } catch (error) {
    console.error(error);
  }
})();
