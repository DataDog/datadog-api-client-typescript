/**
 * Update incident postmortem returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateIncidentPostmortem"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

// there is a valid "incident" in the system
const INCIDENT_DATA_ID = process.env.INCIDENT_DATA_ID as string;

// there is a valid "incident_postmortem" in the system
const INCIDENT_POSTMORTEM_DATA_ID = process.env
  .INCIDENT_POSTMORTEM_DATA_ID as string;

const params: v2.IncidentsApiUpdateIncidentPostmortemRequest = {
  body: {
    data: {
      id: INCIDENT_POSTMORTEM_DATA_ID,
      type: "incident_postmortems",
      attributes: {
        status: "completed",
      },
    },
  },
  incidentId: INCIDENT_DATA_ID,
};

apiInstance
  .updateIncidentPostmortem(params)
  .then((data: v2.IncidentPostmortemResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
