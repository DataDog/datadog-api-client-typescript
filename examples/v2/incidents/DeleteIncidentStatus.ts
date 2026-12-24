/**
 * Delete an incident status returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteIncidentStatus"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

// there is a valid "incident_status" in the system
const INCIDENT_STATUS_DATA_ID = process.env.INCIDENT_STATUS_DATA_ID as string;

const params: v2.IncidentsApiDeleteIncidentStatusRequest = {
  statusId: INCIDENT_STATUS_DATA_ID,
};

apiInstance
  .deleteIncidentStatus(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
