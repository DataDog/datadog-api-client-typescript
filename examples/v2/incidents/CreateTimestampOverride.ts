/**
 * Create an incident timestamp override returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createTimestampOverride"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiCreateTimestampOverrideRequest = {
  body: {
    data: {
      type: "incidents_timestamp_overrides",
      attributes: {
        timestampType: "detected",
        timestampValue: new Date(2024, 1, 1, 10, 0, 0, 0),
      },
    },
  },
  incidentId: "incident_id",
};

apiInstance
  .createTimestampOverride(params)
  .then((data: v2.IncidentTimestampOverrideResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
