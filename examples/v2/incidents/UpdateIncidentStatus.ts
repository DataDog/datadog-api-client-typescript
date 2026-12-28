/**
 * Update an incident status returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateIncidentStatus"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

// there is a valid "incident_status" in the system
const INCIDENT_STATUS_DATA_ID = process.env.INCIDENT_STATUS_DATA_ID as string;

const params: v2.IncidentsApiUpdateIncidentStatusRequest = {
  body: {
    data: {
      id: INCIDENT_STATUS_DATA_ID,
      type: "incident_statuses",
      attributes: {
        description: "The team is investigating the cause of the incident.",
        color: "orange",
        ordinal: "1.5",
        enabled: true,
      },
    },
  },
  statusId: INCIDENT_STATUS_DATA_ID,
};

apiInstance
  .updateIncidentStatus(params)
  .then((data: v2.IncidentStatusResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
