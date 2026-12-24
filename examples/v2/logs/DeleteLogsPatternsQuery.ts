/**
 * Cancel a logs patterns query returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteLogsPatternsQuery"] = true;
const apiInstance = new v2.LogsApi(configuration);

const params: v2.LogsApiDeleteLogsPatternsQueryRequest = {
  requestId: "request_id",
};

apiInstance
  .deleteLogsPatternsQuery(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
