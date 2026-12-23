/**
 * Create an incident Google Chat configuration returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createIncidentGoogleChatConfiguration"] =
  true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiCreateIncidentGoogleChatConfigurationRequest = {
  body: {
    data: {
      type: "google_chat_configurations",
      attributes: {
        domainId: "my-domain",
        spaceNameTemplate: "{{incident.title}}",
        spaceTimeZone: "America/New_York",
        spaceTargetAudienceId: "123456789",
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
  .createIncidentGoogleChatConfiguration(params)
  .then((data: v2.IncidentGoogleChatConfigurationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
