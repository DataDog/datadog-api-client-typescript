/**
 * Get the Error Tracking ingestion summary returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getErrorTrackingIngestionSummary"] = true;
const apiInstance = new v2.ErrorTrackingApi(configuration);

const params: v2.ErrorTrackingApiGetErrorTrackingIngestionSummaryRequest = {
  filterFrom: 1636625471000,
  filterTo: 1636629071000,
};

apiInstance
  .getErrorTrackingIngestionSummary(params)
  .then((data: v2.ErrorTrackingIngestionSummaryResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
