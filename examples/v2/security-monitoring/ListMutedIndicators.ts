/**
 * List muted indicators returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listMutedIndicators"] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

apiInstance
  .listMutedIndicators()
  .then((data: v2.MutedIndicatorsListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
