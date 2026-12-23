/**
 * Update an incident Google Meet configuration returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateIncidentGoogleMeetConfiguration"] =
  true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiUpdateIncidentGoogleMeetConfigurationRequest = {
  body: {
    data: {
      id: "00000000-0000-0000-0000-000000000000",
      type: "google_meet_configurations",
      attributes: {
        allowManualMeetingCreation: true,
        autoSummarize: false,
      },
    },
  },
  id: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .updateIncidentGoogleMeetConfiguration(params)
  .then((data: v2.IncidentGoogleMeetConfigurationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
