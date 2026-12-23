/**
 * Create an incident Google Meet configuration returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createIncidentGoogleMeetConfiguration"] =
  true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiCreateIncidentGoogleMeetConfigurationRequest = {
  body: {
    data: {
      type: "google_meet_configurations",
      attributes: {
        allowManualMeetingCreation: true,
        autoSummarize: false,
      },
      relationships: {
        incidentType: {
          data: {
            id: "00000000-0000-0000-0000-000000000000",
            type: "incident_types",
          },
        },
      },
    },
  },
};

apiInstance
  .createIncidentGoogleMeetConfiguration(params)
  .then((data: v2.IncidentGoogleMeetConfigurationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
