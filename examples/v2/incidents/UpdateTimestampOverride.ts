/**
 * Update an incident timestamp override returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateTimestampOverride"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiUpdateTimestampOverrideRequest = {
  body: {
    data: {
      id: "00000000-0000-0000-0000-000000000000",
      type: "incidents_timestamp_overrides",
      attributes: {
        timestampValue: new Date(2024, 1, 1, 10, 0, 0, 0),
      },
    },
  },
  incidentId: "incident_id",
  id: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .updateTimestampOverride(params)
  .then((data: v2.IncidentTimestampOverrideResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
