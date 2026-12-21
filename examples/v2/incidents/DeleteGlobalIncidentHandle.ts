/**
 * Delete global incident handle returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteGlobalIncidentHandle"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiDeleteGlobalIncidentHandleRequest = {
  incidentHandleId: "b2494081-cdf0-4205-b366-4e1dd4fdf0bf",
};

apiInstance
  .deleteGlobalIncidentHandle(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
