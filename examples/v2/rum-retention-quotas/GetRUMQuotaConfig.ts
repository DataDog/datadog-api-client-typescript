/**
 * Get a RUM retention quota configuration returns "OK" response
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

const params: v2.RUMRetentionQuotasApiGetRUMQuotaConfigRequest = {
  scopeType: "application",
  scopeId: "15941ba1-e256-4701-9443-96c824b13e88",
};

apiInstance
  .getRUMQuotaConfig(params)
  .then((data: v2.RUMRetentionQuotaConfigResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
