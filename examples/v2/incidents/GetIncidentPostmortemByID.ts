/**
 * Get incident postmortem by ID returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getIncidentPostmortemByID"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

// there is a valid "incident_postmortem" in the system
const INCIDENT_POSTMORTEM_DATA_ID = process.env
  .INCIDENT_POSTMORTEM_DATA_ID as string;

const params: v2.IncidentsApiGetIncidentPostmortemByIDRequest = {
  postmortemId: INCIDENT_POSTMORTEM_DATA_ID,
};

apiInstance
  .getIncidentPostmortemByID(params)
  .then((data: v2.IncidentPostmortemResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
