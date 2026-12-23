/**
 * List incident timestamp overrides returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listTimestampOverrides"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiListTimestampOverridesRequest = {
  incidentId: "incident_id",
};

apiInstance
  .listTimestampOverrides(params)
  .then((data: v2.IncidentTimestampOverridesResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
