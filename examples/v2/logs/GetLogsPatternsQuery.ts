/**
 * Get a logs patterns query returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getLogsPatternsQuery"] = true;
const apiInstance = new v2.LogsApi(configuration);

const params: v2.LogsApiGetLogsPatternsQueryRequest = {
  requestId: "request_id",
};

apiInstance
  .getLogsPatternsQuery(params)
  .then((data: v2.LogsPatternsQueryResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
