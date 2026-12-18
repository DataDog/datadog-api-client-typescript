/**
 * Delete a RUM retention quota configuration returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.RUMRetentionQuotasApi(configuration);

const params: v2.RUMRetentionQuotasApiDeleteRUMQuotaConfigRequest = {
  scopeType: "application",
  scopeId: "15941ba1-e256-4701-9443-96c824b13e88",
};

apiInstance
  .deleteRUMQuotaConfig(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
